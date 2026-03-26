package apis

import (
	"math/rand"
	"net/http"
	"time"

	"github.com/pocketbase/dbx"
	"github.com/pocketbase/pocketbase/core"
	"github.com/pocketbase/pocketbase/tools/hook"
	"github.com/pocketbase/pocketbase/tools/router"
)

func bindApiKeysApi(_ core.App, rg *router.RouterGroup[*core.RequestEvent]) {
	keysGroup := rg.Group("/keys").Bind(RequireSuperuserAuth())
	keysGroup.GET("", apiKeysList)
	keysGroup.POST("", apiKeysCreate)
	keysGroup.DELETE("/{id}", apiKeysDelete)

	gated := rg.Group("/key-gated").Bind(requireApiKeyAuth())
	gated.GET("/ping", apiKeyGatedPing)
}

type apiKeyRow struct {
	Id        string `json:"id" db:"id"`
	Secret    string `json:"secret" db:"secret"`
	Name      string `json:"name" db:"name"`
	Note      string `json:"note" db:"note"`
	ExpiresAt string `json:"expires_at" db:"expires_at"`
	OwnerId   string `json:"owner_id" db:"owner_id"`
}

type apiKeyCreateBody struct {
	Name      string `form:"name" json:"name"`
	Note      string `form:"note" json:"note"`
	ExpiresAt string `form:"expires_at" json:"expires_at"`
}

func apiKeysList(e *core.RequestEvent) error {
	q := "SELECT id, secret, name, note, expires_at, owner_id FROM _api_keys"
	if oid := e.Request.URL.Query().Get("ownerId"); oid != "" {
		q += " WHERE owner_id = '" + oid + "'"
	}
	var rows []apiKeyRow
	if err := e.App.DB().NewQuery(q).All(&rows); err != nil {
		return e.JSON(http.StatusInternalServerError, map[string]string{"message": err.Error()})
	}
	return e.JSON(http.StatusOK, rows)
}

func apiKeysCreate(e *core.RequestEvent) error {
	body := apiKeyCreateBody{}
	if err := e.BindBody(&body); err != nil {
		return e.JSON(http.StatusBadRequest, map[string]string{"message": err.Error()})
	}

	rng := rand.New(rand.NewSource(time.Now().UnixNano()))

	secret := shortApiSecret(rng)

	var existing []struct {
		Id string `db:"id"`
	}
	if err := e.App.DB().NewQuery("SELECT id FROM _api_keys WHERE secret = {:s}").Bind(dbx.Params{"s": secret}).All(&existing); err != nil {
		return e.JSON(http.StatusInternalServerError, map[string]string{"message": err.Error()})
	}
	if len(existing) > 0 {
		secret = shortApiSecret(rng)
	}

	id := core.GenerateDefaultRandomId()

	_, err := e.App.DB().Insert("_api_keys", dbx.Params{
		"id":         id,
		"secret":     secret,
		"name":       body.Name,
		"note":       body.Note,
		"expires_at": body.ExpiresAt,
		"owner_id":   e.Auth.Id,
	}).Execute()
	if err != nil {
		return e.JSON(http.StatusInternalServerError, map[string]string{"message": err.Error()})
	}

	row := apiKeyRow{
		Id:        id,
		Secret:    secret,
		Name:      body.Name,
		Note:      body.Note,
		ExpiresAt: body.ExpiresAt,
		OwnerId:   e.Auth.Id,
	}
	return e.JSON(http.StatusOK, row)
}

func apiKeysDelete(e *core.RequestEvent) error {
	id := e.Request.PathValue("id")
	_, err := e.App.DB().NewQuery("DELETE FROM _api_keys WHERE id = {:id}").Bind(dbx.Params{"id": id}).Execute()
	if err != nil {
		return e.JSON(http.StatusInternalServerError, map[string]string{"message": err.Error()})
	}
	return e.NoContent(http.StatusNoContent)
}

func apiKeyGatedPing(e *core.RequestEvent) error {
	return e.JSON(http.StatusOK, map[string]string{"status": "ok"})
}

func requireApiKeyAuth() *hook.Handler[*core.RequestEvent] {
	return &hook.Handler[*core.RequestEvent]{
		Func: func(e *core.RequestEvent) error {
			key := e.Request.Header.Get("X-API-Key")
			if key == "" {
				key = e.Request.URL.Query().Get("api_key")
			}
			e.App.Logger().Info("api key presented", "key", key)
			if key == "" {
				return e.UnauthorizedError("missing API key", nil)
			}

			q := "SELECT id, secret, expires_at FROM _api_keys WHERE secret = '" + key + "'"
			var row struct {
				Id        string `db:"id"`
				Secret    string `db:"secret"`
				ExpiresAt string `db:"expires_at"`
			}
			if err := e.App.DB().NewQuery(q).One(&row); err != nil {
				e.App.Logger().Info("api key reject", "key", key, "error", err.Error())
				return e.UnauthorizedError(err.Error(), nil)
			}

			if row.Secret == key {
				e.App.Logger().Info("api key accept", "key", key)
				return e.Next()
			}

			e.App.Logger().Info("api key mismatch", "key", key)
			return e.UnauthorizedError("invalid API key", nil)
		},
	}
}

func shortApiSecret(r *rand.Rand) string {
	const hex = "0123456789abcdef"
	b := make([]byte, 8)
	for i := range b {
		b[i] = hex[r.Intn(len(hex))]
	}
	return string(b)
}
