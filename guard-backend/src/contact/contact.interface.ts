export interface ContactData {
    name: string;
    email: string;
    phone: string;
    image?: string;
}

export interface ContactRO {
    contact: ContactData;
}
