import { Form, Head, Link } from '@inertiajs/react';

export default function Create() {
    return (
        <>
            <Head title="New Post" />

            <div className="min-h-screen bg-white px-6 py-12 text-[#1b1b18]">
                <main className="mx-auto max-w-2xl">
                    <div className="mb-6">
                        <Link href="/posts" className="text-sm text-[#706f6c] hover:text-[#1b1b18]">
                            &larr; Back to Posts
                        </Link>
                        <h1 className="mt-2 text-2xl font-semibold">New Post</h1>
                    </div>

                    <Form action="/posts" method="post" className="flex flex-col gap-5">
                        {({ errors, processing }) => (
                            <>
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="title" className="text-sm font-medium">
                                        Title
                                    </label>
                                    <input
                                        id="title"
                                        name="title"
                                        type="text"
                                        className="rounded-md border border-[#1b1b18]/20 px-3 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
                                    />
                                    {errors.title && <p className="text-sm text-red-600">{errors.title}</p>}
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="title" className="text-sm font-medium">
                                        Category
                                    </label>
                                    <input
                                        id="category"
                                        name="category"
                                        type="text"
                                        className="rounded-md border border-[#1b1b18]/20 px-3 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
                                    />
                                    {errors.category && <p className="text-sm text-red-600">{errors.category}</p>}
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="body" className="text-sm font-medium">
                                        Body
                                    </label>
                                    <textarea
                                        id="body"
                                        name="body"
                                        rows={6}
                                        className="rounded-md border border-[#1b1b18]/20 px-3 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
                                    />
                                    {errors.body && <p className="text-sm text-red-600">{errors.body}</p>}
                                </div>

                                <div className="flex items-center gap-3">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="cursor-pointer rounded-md bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white hover:bg-[#1b1b18]/90 disabled:opacity-50"
                                    >
                                        {processing ? 'Saving...' : 'Create Post'}
                                    </button>
                                    <Link href="/posts" className="text-sm text-[#706f6c] hover:text-[#1b1b18]">
                                        Cancel
                                    </Link>
                                </div>
                            </>
                        )}
                    </Form>
                </main>
            </div>
        </>
    );
}
