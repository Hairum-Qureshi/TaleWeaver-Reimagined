export type Notification = {
    id: string,
    userId: string,
    type: 'starter_response' | 'starter_like' | 'new_follower' | 'new_message',
    content: string,
    read: boolean,
    createdAt: Date,
    updatedAt: Date,
}