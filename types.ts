export type PostType = {
    id: number,
    username: string,
    userImage: string,
    time: string,
    hashtags?: string[],
    postImage?: string,
    views: number,
    retweets: number,
    likes: number,
    desc: string,
}