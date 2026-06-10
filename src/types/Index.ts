export interface User {
    id         : number;
    name       : string;
    email      : string;
    role       : 'admin' | 'author' | 'user';
    mode       : 'author' | 'reader';
    is_blocked : boolean;
}

export interface Article {
    id          : number;
    title       : string;
    content     : string;
    visibility  : 'public' | 'private';
    count_view  : number;
    likes_count : number;
    author      : User;
    comments    : Comment[];
    likes       : Like[];
    created_at  : string;
    updated_at  : string;
}

export interface Comment {
    id              : number;
    content_comment : string;
    commentator     : User;
    created_at      : string;
}

export interface Like {
    id    : number;
    liker : User;
}

export type ArticleVisibility = 'public' | 'private';
export type UserRole          = 'admin' | 'author' | 'user';
export type UserMode          = 'author' | 'reader';