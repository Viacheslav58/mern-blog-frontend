import React from 'react';
import styles from './UserInfo.module.scss';

export const UserInfo = ({ avatarUrl, fullName, additionalText }) => {
    return (
        <div className={styles.root}>
            <img
                className={styles.avatar}
                src={avatarUrl || '/noavatar.png'}
                alt={fullName}
            />
            <div className={styles.userDetails}>
                <span className={styles.userName}>{fullName}</span>
                {/* <span className={styles.additional}>{additionalText}</span> */}
                <span className={styles.additional}>
                    {new Date(additionalText).toLocaleString('ua-Ua', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                    })}
                </span>
            </div>
        </div>
    );
};
