package seeders

import (
	"context"

	laravel "go.laravel.com"

	"app/database/factories"
	"app/models"
)

var All = []laravel.Seeder{
	{Name: "database", Run: database, WithoutEvents: true},
	{Name: "posts", Run: posts, WithoutEvents: true},
}

func database(ctx context.Context) error {
	if _, err := factories.User.Create(ctx, func(user *models.User) {
		user.Name = "Test User"
		user.Email = "test@example.com"
	}); err != nil {
		return err
	}

	return posts(ctx)
}

func posts(ctx context.Context) error {
	catrgories, err := factories.Category.CreateMany(ctx, 3)
	if err != nil {
		return err
	}

	_, err = factories.Post.Recycle(catrgories).CreateMany(ctx, 5)

	return err
}
