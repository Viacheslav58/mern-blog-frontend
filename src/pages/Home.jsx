import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Grid from '@mui/material/Grid';
import Pagination from '@mui/material/Pagination';

import axios from '../axios';

import { Post } from '../components/Post';
import { TagsBlock } from '../components/TagsBlock';
import { CommentsBlock } from '../components/CommentsBlock';
import { use } from 'react';
import {
    fetchPosts,
    fetchTags,
    fetchPopularPosts,
    fetchPopularPostsPag,
    fetchReviews,
    fetchPostsPag,
} from '../redux/slices/posts';

export const Home = () => {
    const dispatch = useDispatch();
    const userData = useSelector((state) => state.auth.data);
    const { posts, tags, reviews } = useSelector((state) => state.posts);

    const [page, setPage] = useState(1);
    const limit = 3;

    const [value, setValue] = useState(0);

    const isPostsLoading = posts.status === 'loading';
    const isTagsLoading = tags.status === 'loading';
    const isReviewsLoading = reviews.status === 'loading';

    React.useEffect(() => {
        // dispatch(fetchPostsPag({ page, limit }));
        // dispatch(fetchPosts());
        dispatch(fetchTags());
        dispatch(fetchReviews());
        setValue(0);
    }, []);

    React.useEffect(() => {
        switch (value) {
            case 0:
                dispatch(fetchPostsPag({ page, limit }));
                break;
            case 1:
                dispatch(fetchPostsPag({ page, limit }));
                break;
            case 2:
                dispatch(fetchPopularPostsPag({ page, limit }));
                break;

            default:
                dispatch(fetchPostsPag({ page, limit }));
                break;
        }
    }, [page]);

    // console.log(posts);
    // console.log(userData?._id);
    // console.log(reviews.items.length);

    const handleAllPosts = () => {
        setPage(1);
        // dispatch(fetchPosts());
        dispatch(fetchPostsPag({ page, limit }));
        setValue(0);
    };

    const handleNewPosts = () => {
        // dispatch(fetchPosts());
        setPage(1);
        dispatch(fetchPostsPag({ page, limit }));
        setValue(1);
    };

    const handlePopularPosts = () => {
        setPage(1);
        // dispatch(fetchPopularPosts());
        dispatch(fetchPopularPostsPag({ page, limit }));
        setValue(2);
    };

    const handlePageChange = (_, value) => {
        setPage(value);
    };

    return (
        <>
            <Tabs
                style={{ marginBottom: 15 }}
                value={value}
                aria-label="basic tabs example"
            >
                <Tab value={0} onClick={handleAllPosts} label="Всі" />
                <Tab value={1} onClick={handleNewPosts} label="Нові" />
                <Tab value={2} onClick={handlePopularPosts} label="Популярі" />
            </Tabs>
            <Grid container spacing={4}>
                <Grid xs={8} item>
                    {(isPostsLoading ? [...Array(5)] : posts.items.posts).map(
                        (obj, index) =>
                            isPostsLoading ? (
                                <Post key={index} isLoading={true} />
                            ) : (
                                <Post
                                    key={index}
                                    id={obj._id}
                                    title={obj.title}
                                    imageUrl={
                                        obj.imageUrl
                                            ? `http://localhost:4444${obj.imageUrl}`
                                            : ''
                                    }
                                    user={obj.user}
                                    createdAt={obj.createdAt}
                                    viewsCount={obj.viewsCount}
                                    commentsCount={obj.reviews.length}
                                    tags={obj.tags}
                                    isEditable={userData?._id === obj.user._id}
                                />
                            )
                    )}
                </Grid>
                <Grid xs={4} item>
                    <TagsBlock items={tags.items} isLoading={isTagsLoading} />
                    <CommentsBlock items={reviews.items} isLoading={false} />
                </Grid>
            </Grid>
            {/* пагинация */}
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginTop: 20,
                }}
            >
                <Pagination
                    count={posts.items.pages} // кол-во страниц из API
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                />
            </div>
        </>
    );
};
