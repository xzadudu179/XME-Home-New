declare module '*.yaml' {
    interface FriendLink {
        name: string;
        link: string;
        description: string;
        avatar: string;
        thumbnail?: string;
        custom_position?: string;
    }

    interface FriendLinkGroup {
        has_thumbnail: boolean;
        list: FriendLink[];
    }

    const content: {
        links: FriendLinkGroup[];
    };
    export default content;
}
