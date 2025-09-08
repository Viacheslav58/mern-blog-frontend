import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../axios';

import { Post } from '../components/Post';
import { Index } from '../components/AddComment';
import { CommentsBlock } from '../components/CommentsBlock';
import ReactMarkdown from 'react-markdown';

export const FullPost = () => {
    const [data, setData] = useState();
    const [isLoading, setLoading] = useState(true);

    const { id } = useParams();

    useEffect(() => {
        axios
            .get(`/posts/${id}`)
            .then((res) => {
                setData(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.warn(err);
                alert('Ошибка при получении статьи');
            });
    }, []);
    console.log(data);

    if (isLoading) {
        return <Post isLoading={isLoading} isFullPost />;
    }

    return (
        <>
            <Post
                id={data._id}
                title={data.title}
                imageUrl={
                    data.imageUrl ? `http://localhost:4444${data.imageUrl}` : ''
                }
                user={data.user}
                createdAt={data.createdAt}
                viewsCount={data.viewsCount}
                commentsCount={data.reviews.length}
                tags={data.tags}
                isFullPost
            >
                <ReactMarkdown children={data.text} />
            </Post>
            <CommentsBlock items={data.reviews} isLoading={isLoading}>
                {/* <Index
                    data={data}
                    onAddReview={(newReview) => {
                        setData((prev) => ({
                            ...prev,
                            reviews: [newReview, ...prev.reviews], // обновляем список
                        }));
                    }}
                /> */}
                <Index
                    onAddReview={() => {
                        axios
                            .get(`/posts/${id}`)
                            .then((res) => setData(res.data));
                    }}
                />
            </CommentsBlock>
        </>
    );
};
