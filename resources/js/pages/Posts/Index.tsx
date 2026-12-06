import { Head, Link } from '@inertiajs/react';

interface Post {
    id: number;
    title: string;
    body: string;
    category: string;
    created_at: string;
}

interface Props {
    posts: Post[];
}

export default function Index({ posts }: Props) {
    return (
        <>
            <Head title="Posts" />

            <div className="min-h-screen bg-white px-6 py-12 text-[#1b1b18]">
                <main className="mx-auto max-w-2xl">
                    <header className="mb-8 flex items-center justify-between border-b border-[#1b1b18]/10 pb-4">
                        <h1 className="text-2xl font-semibold">Posts</h1>
                        <Link
                            href="/posts/create"
                            className="rounded-md bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white hover:bg-[#1b1b18]/90"
                        >
                            New Post
                        </Link>
                    </header>

                    {posts.length === 0 ? (
                        <p className="text-sm text-[#706f6c]">No posts yet.</p>
                    ) : (
                        <ul className="flex flex-col gap-4">
                            {posts.map((post) => (
                                <li key={post.id} className="rounded-lg border border-[#1b1b18]/10 p-4">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <Link
                                                href={`/posts/${post.id}`}
                                                className="text-lg font-medium hover:underline"
                                            >
                                                {post.title}
                                            </Link>
                                            <p className="mt-1 line-clamp-2 text-[#706f6c]">{post.category}</p>
                                            <p className="mt-1 line-clamp-2 text-sm text-[#706f6c]">{post.body}</p>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-3 text-sm">
                                            <Link
                                                href={`/posts/${post.id}/edit`}
                                                className="text-[#706f6c] hover:text-[#1b1b18]"
                                            >
                                                Edit
                                            </Link>
                                            <Link
                                                href={`/posts/${post.id}`}
                                                method="delete"
                                                as="button"
                                                className="cursor-pointer text-red-600 hover:text-red-700"
                                            >
                                                Delete
                                            </Link>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </main>
            </div>
        </>
    );
}
