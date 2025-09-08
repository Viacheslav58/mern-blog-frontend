import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Grid from '@mui/material/Grid';

import axios from '../axios';

import { Post } from '../components/Post';

import { useParams } from 'react-router-dom';

export const Tag = () => {
    const [data, setData] = useState();
    const [isLoading, setLoading] = useState(true);

    const { name } = useParams();

    useEffect(() => {
        axios
            .get(`/posts/tag/${name}`)
            .then((res) => {
                setData(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.warn(err);
                alert('Ошибка при получении статей');
            });
    }, [name]);

    console.log(data);

    return (
        <>
            <h1>{`#${name}`}</h1>
            <Grid container spacing={4}>
                <Grid xs={8} item>
                    {(isLoading ? [...Array(5)] : data).map((obj, index) =>
                        isLoading ? (
                            <Post key={index} isLoading={isLoading} />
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
                                commentsCount={3}
                                tags={obj.tags}
                                // isEditable={userData?._id === obj.user._id}
                            />
                        )
                    )}
                </Grid>
            </Grid>
        </>
    );
};
