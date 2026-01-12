import { ApiService } from "src/app/core/Services/api.service";
import { Users } from "../models/user.model";

export class UserService{
      constructor(private api: ApiService) { }

      getAllUsers() {
            return this.api.get<Users[]>('/Users')
      }

      getUserById(id : number) {
            return this.api.get<Users>(`Users/${id}`)
      }
      CreateUser(body:any) {
            this.api.put
      }
      delete(id: number) {
            this.api.delete<Users>(`/deleteUser/${id}`)
      }
}