import 'react';

declare module 'react' {
    interface CSSProperties {
        '--d'?: number | string;
    }
}