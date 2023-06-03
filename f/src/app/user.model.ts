export interface IUser{
    _id?: string,
    user_name: string
}
export class User implements IUser{
    _id?: string
    user_name!: string
}

