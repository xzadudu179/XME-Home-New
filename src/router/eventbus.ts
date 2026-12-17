import mitt from 'mitt';

type AppEvents = {
    'page-ready': string;
};

export const eventBus = mitt<AppEvents>();
