export { };

declare global {
    interface Window {
        SaaSKitWidget?: {
            init: (config: {
                apiUrl: string;
                chatKey: string;
                token?: string;
                branding?: { position?: "bottom-right" | "bottom-left" };
                theme?: { primaryColor?: string };
                showCloseButton?: boolean;
            }) => void;
            open: () => void;
            close: () => void;
            destroy: () => void;
            toggle: () => void;
        };
        synergon?: {
            openChat: () => void;
            closeChat: () => void;
            isReady: () => boolean;
        };
    }
}
