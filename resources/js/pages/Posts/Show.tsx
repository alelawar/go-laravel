import { Head, Link } from '@inertiajs/react';

interface Post {
    id: number;
    title: string;
    body: string;
    category: string;
    created_at: string;
}

interface Props {
    post: Post;
}

export default function Show({ post }: Props) {
    return (
        <>
            <Head title={post.title} />

            <div className="min-h-screen bg-white px-6 py-12 text-[#1b1b18]">
                <main className="mx-auto max-w-2xl">
                    <div className="mb-6 flex items-center justify-between">
                        <Link href="/posts" className="text-sm text-[#706f6c] hover:text-[#1b1b18]">
                            &larr; Back to Posts
                        </Link>

                        <div className="flex items-center gap-3 text-sm">
                            <Link
                                href={`/posts/${post.id}/edit`}
                                className="rounded-md border border-[#1b1b18]/20 px-3 py-1.5 hover:bg-[#1b1b18]/5"
                            >
                                Edit
                            </Link>
                            <Link
                                href={`/posts/${post.id}`}
                                method="delete"
                                as="button"
                                className="cursor-pointer rounded-md border border-red-200 px-3 py-1.5 text-red-600 hover:bg-red-50"
                            >
                                Delete
                            </Link>
                        </div>
                    </div>

                    <article>
                        <h1 className="text-3xl font-semibold">{post.title}</h1>
                        <h1 className="text-xl font-semibold">{post.category}</h1>
                        <p className="mt-4 whitespace-pre-wrap leading-relaxed text-[#706f6c]">{post.body}</p>
                    </article>
                </main>
            </div>
        </>
    );
}
