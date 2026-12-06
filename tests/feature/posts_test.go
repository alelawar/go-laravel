package feature_test

import (
	"fmt"
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestPostsIndexListsPosts(t *testing.T) {
	client := tests.New(t)
	client.CreateMany(2, factories.Post)

	client.Get("/posts").
		AssertOK().
		AssertInertia("Posts/Index")
}

func TestPostCreateFormRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/posts/create").
		AssertOK().
		AssertInertia("Posts/Create")
}

func TestPostCanBeCreated(t *testing.T) {
	client := tests.New(t)

	res := client.Post("/posts", url.Values{
		"title": {"Hello Laravel for Go"},
		"body":  {"This is my first post."},
	})

	post, err := model.Query[models.Post]().WhereEq("title", "Hello Laravel for Go").First(client.Context())
	if err != nil {
		t.Fatal(err)
	}

	res.AssertRedirect(fmt.Sprintf("/posts/%d", post.ID))

	client.AssertDatabaseHas("posts", db.Values{
		"id":    post.ID,
		"title": "Hello Laravel for Go",
		"body":  "This is my first post.",
	})
}

func TestPostValidationRejectsEmptyInput(t *testing.T) {
	client := tests.New(t)

	client.Post("/posts", url.Values{
		"title": {""},
		"body":  {""},
	}).AssertInvalid("title", "body")

	client.AssertDatabaseCount("posts", 0)
}

func TestPostCanBeViewed(t *testing.T) {
	client := tests.New(t)
	post := client.Create(factories.Post, func(p *models.Post) {
		p.Title = "Readable Title"
	})

	client.Get(fmt.Sprintf("/posts/%d", post.ID)).
		AssertOK().
		AssertInertia("Posts/Show").
		AssertProp("post.title", "Readable Title")
}

func TestPostCanBeUpdated(t *testing.T) {
	client := tests.New(t)
	post := client.Create(factories.Post)

	client.Put(fmt.Sprintf("/posts/%d", post.ID), url.Values{
		"title": {"Updated Title"},
		"body":  {"Updated body content."},
	}).AssertRedirect(fmt.Sprintf("/posts/%d", post.ID))

	client.AssertDatabaseHas("posts", db.Values{
		"id":    post.ID,
		"title": "Updated Title",
		"body":  "Updated body content.",
	})
}

func TestPostCanBeDeleted(t *testing.T) {
	client := tests.New(t)
	post := client.Create(factories.Post)

	client.Delete(fmt.Sprintf("/posts/%d", post.ID)).
		AssertRedirect("/posts")

	client.AssertModelMissing(&post)
}

func TestPostsSeederCreatesPosts(t *testing.T) {
	client := tests.New(t)

	client.Seed("posts")

	client.AssertDatabaseCount("posts", 5)
}
