'use client'
import Posts from "@/components/Posts";
import { Suspense } from "react";


const PostPage = () => {
    const postPromise = fetch('https://jsonplaceholder.typicode.com/posts')
    .then (res => res.json());
    return (
        <div>
            <Suspense fallback ={<div>loading....</div>}>
                <Posts postPromise={postPromise}></Posts>
            </Suspense>
        </div>
    );
};

export default PostPage;