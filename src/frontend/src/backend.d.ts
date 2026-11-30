import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Cell {
    value: Value;
    name: string;
}
export interface CreateReservationRequest {
    customerName: string;
    item: ReservationItem;
    deliveryDate: string;
    notes?: string;
    quantity: bigint;
    phone: string;
}
export type Error_ = {
    __kind__: "FrontendOriginsNotConfigured";
    FrontendOriginsNotConfigured: null;
} | {
    __kind__: "MixedSsoSources";
    MixedSsoSources: {
        otherKeys: Array<string>;
        ssoKeys: Array<string>;
    };
} | {
    __kind__: "Stale";
    Stale: {
        ageNs: bigint;
    };
} | {
    __kind__: "MalformedCandid";
    MalformedCandid: null;
} | {
    __kind__: "AmbiguousAttribute";
    AmbiguousAttribute: {
        field: string;
        sources: Array<string>;
    };
} | {
    __kind__: "NoAttributes";
    NoAttributes: null;
} | {
    __kind__: "UnknownNonce";
    UnknownNonce: null;
} | {
    __kind__: "UntrustedSsoSource";
    UntrustedSsoSource: {
        domain: string;
    };
} | {
    __kind__: "MissingField";
    MissingField: string;
} | {
    __kind__: "FrontendOriginMismatch";
    FrontendOriginMismatch: {
        got: string;
        expected: Array<string>;
    };
};
export interface Flavor {
    id: Id;
    displayOrder: bigint;
    name: string;
    slug: string;
    description: string;
    imageRef: string;
    weightGrams: bigint;
    ingredients: string;
}
export interface GiftBox {
    id: Id;
    contents: string;
    displayOrder: bigint;
    name: string;
    description: string;
    imageRef: string;
}
export type Id = bigint;
export interface Reservation {
    id: Id;
    customerName: string;
    status: ReservationStatus;
    item: ReservationItem;
    createdAt: Timestamp;
    deliveryDate: string;
    notes?: string;
    quantity: bigint;
    phone: string;
}
export type ReservationItem = {
    __kind__: "box";
    box: Id;
} | {
    __kind__: "flavor";
    flavor: Id;
};
export interface Result {
    hasMore: boolean;
    rows: Array<Array<Cell>>;
}
export type Result__1 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: Error_;
};
export type Timestamp = bigint;
export type Value = {
    __kind__: "int";
    int: bigint;
} | {
    __kind__: "nat";
    nat: bigint;
} | {
    __kind__: "float";
    float: number;
} | {
    __kind__: "bool";
    bool: boolean;
} | {
    __kind__: "null";
    null: null;
} | {
    __kind__: "text";
    text: string;
};
export enum ReservationError {
    emptyName = "emptyName",
    emptyPhone = "emptyPhone",
    unknownItem = "unknownItem",
    deliveryTooSoon = "deliveryTooSoon",
    invalidDeliveryDate = "invalidDeliveryDate",
    invalidQuantity = "invalidQuantity"
}
export enum ReservationStatus {
    cancelled = "cancelled",
    pending = "pending",
    confirmed = "confirmed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createReservation(request: CreateReservationRequest): Promise<{
        __kind__: "ok";
        ok: Reservation;
    } | {
        __kind__: "err";
        err: ReservationError;
    }>;
    execute(qJson: string): Promise<Result>;
    getApiDoc(): Promise<string>;
    getCallerUserRole(): Promise<UserRole>;
    /**
     * / A single flavor looked up by its slug.
     */
    getFlavorBySlug(slug: string): Promise<Flavor | null>;
    isCallerAdmin(): Promise<boolean>;
    /**
     * / All flavors in display order.
     */
    listFlavors(): Promise<Array<Flavor>>;
    /**
     * / All gift boxes in display order.
     */
    listGiftBoxes(): Promise<Array<GiftBox>>;
    listMyReservations(): Promise<Array<Reservation>>;
    schema(): Promise<string>;
}
