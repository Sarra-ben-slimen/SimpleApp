import { Injectable } from "@angular/core";
import { catchError, Observable, throwError } from "rxjs";
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService{
      private readonly baseUrl = '';


      
      constructor(private http: HttpClient) { }
      get<T>(endpoint: string, params?: any): Observable<T> {
            return this.http.get<T>(
                  `${this.baseUrl}${endpoint}`,
                  { params }
            ).pipe(catchError(this.handleError));
      }
      post<T>(endpoint: string, body: any): Observable<T>{
            return this.http.post<T>(`${this.baseUrl}${endpoint}`, body)
                  .pipe(catchError(this.handleError))
      }

      put<T>(endpoint: string, body: any): Observable<T>{
            return this.http.put<T>(`${this.baseUrl}${endpoint}`, body)
                  .pipe(catchError(this.handleError));
      }

      delete<T>(endpoint: string): Observable<T>{
            return this.http.delete<T>(`${this.baseUrl}${endpoint}`)
                  .pipe(catchError(this.handleError));
      }
   

      private handleError(error: HttpErrorResponse) {
            return throwError(() => error);
      }
}