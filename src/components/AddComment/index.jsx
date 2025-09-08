import React, { useState } from 'react';

import styles from './AddComment.module.scss';
import { useParams } from 'react-router-dom';
import axios from '../../axios';

import TextField from '@mui/material/TextField';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';

export const Index = ({ data, onAddReview }) => {
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);

    const { id } = useParams();

    const handleInputChange = (event) => {
        setComment(event.target.value);
        // console.log(data.user.fullName);
    };

    const handleButtonClick = async () => {
        if (!comment.trim()) return;

        try {
            setLoading(true);
            const { data } = await axios.post(`/reviews/${id}`, {
                text: comment,
            });

            console.log('Комментарий сохранён:', data);
            setComment('');

            if (onAddReview) {
                // onAddReview(data); // сообщаем родителю про новый отзыв
                onAddReview();
            }
        } catch (err) {
            console.warn(err);
            alert('Ошибка при отправке комментария');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className={styles.root}>
                <Avatar
                    classes={{ root: styles.avatar }}
                    // src="https://mui.com/static/images/avatar/5.jpg"
                    src=""
                />
                <div className={styles.form}>
                    <TextField
                        value={comment}
                        onChange={handleInputChange}
                        label="Написать комментарий"
                        variant="outlined"
                        maxRows={10}
                        multiline
                        fullWidth
                    />
                    <Button
                        onClick={handleButtonClick}
                        variant="contained"
                        disabled={loading}
                    >
                        {loading ? 'Отправка...' : 'Отправить'}
                    </Button>
                </div>
            </div>
        </>
    );
};
