
    export type RemoteKeys = 'client/Button';
    type PackageType<T> = T extends 'client/Button' ? typeof import('client/Button') :any;