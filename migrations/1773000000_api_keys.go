package migrations

import (
	"github.com/pocketbase/pocketbase/core"
)

func init() {
	core.SystemMigrations.Register(func(txApp core.App) error {
		_, err := txApp.DB().NewQuery(`
			CREATE TABLE IF NOT EXISTS _api_keys (
				id TEXT PRIMARY KEY DEFAULT ('r'||lower(hex(randomblob(7)))) NOT NULL,
				secret TEXT NOT NULL,
				name TEXT NOT NULL DEFAULT '',
				note TEXT NOT NULL DEFAULT '',
				expires_at TEXT NOT NULL DEFAULT '',
				owner_id TEXT NOT NULL DEFAULT ''
			);
		`).Execute()
		return err
	}, func(txApp core.App) error {
		_, err := txApp.DB().DropTable("_api_keys").Execute()
		return err
	})
}
