import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpBackend } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, catchError, of, finalize } from 'rxjs';

export interface User {
  _id: string;
  username: string;
  email: string;
  name: string;
  role: string;
  profilePicture?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  // httpDirect bypasea el interceptor — rompe la dependencia circular
  private httpDirect = new HttpClient(inject(HttpBackend));

  private apiUrl = 'http://localhost:3000/api';

  private userSubject = new BehaviorSubject<User | null>(null);
  public user$ = this.userSubject.asObservable();

  private initializedSubject = new BehaviorSubject<boolean>(false);
  public initialized$ = this.initializedSubject.asObservable();

  constructor() {
    this.checkInitialSession();
  }

  private checkInitialSession() {
    // Usa httpDirect para no pasar por el interceptor (evita ciclo)
    this.httpDirect.get<User>(`${this.apiUrl}/users/me`, { withCredentials: true }).pipe(
      tap(user => this.userSubject.next(user)),
      catchError(() => {
        this.userSubject.next(null);
        return of(null);
      }),
      finalize(() => this.initializedSubject.next(true))
    ).subscribe();
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap((res: any) => {
        if (res.user) this.userSubject.next(res.user);
      })
    );
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, data).pipe(
      tap((res: any) => {
        if (res.user) this.userSubject.next(res.user);
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/logout`, {}).pipe(
      tap(() => this.userSubject.next(null)),
      catchError(() => {
        this.userSubject.next(null);
        return of(null);
      })
    );
  }

  // Usa httpDirect para no pasar por el interceptor (evita ciclo en refresh)
  refreshToken(): Observable<any> {
    return this.httpDirect.get(`${this.apiUrl}/auth/refresh`, { withCredentials: true });
  }

  getCurrentUser(): Observable<any> {
    return this.http.get<User>(`${this.apiUrl}/users/me`).pipe(
      tap(user => this.userSubject.next(user))
    );
  }

  clearState() {
    this.userSubject.next(null);
  }
}