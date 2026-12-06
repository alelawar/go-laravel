package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createTableCategory(ctx context.Context) error {
	return schema.Create(ctx, "categories", func(table *schema.Blueprint) {
		table.ID()
		table.Text("name").Unique()
		table.Timestamps()
	})
}
