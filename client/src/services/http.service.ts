import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { AuthService } from './auth.service';
 
@Injectable({
  providedIn: 'root'
})
export class HttpService {
  private serverName = `${environment.apiUrl}`;
 
  constructor(private http: HttpClient) {}
 
  
 sendOtp(email: string): Observable<any> {
  return this.http.post(`${this.serverName}/api/send-otp`, { email });
}

verifyOtp(email: string, otp: string): Observable<any> {
  return this.http.post(`${this.serverName}/api/verify-otp`, { email, otp });
}


resetPassword(data: { email: string; otp: string; newPassword: string }): Observable<any> {
  return this.http.post(`${this.serverName}/api/reset-password`, data);
}


  register(credentials: any):Observable<any>{
    return this.http.post<any>(`${this.serverName}/api/user/register`,credentials)
  }
  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.serverName}/api/user/login`, credentials);
  }
 
  createHospital(hospital:any) :Observable<any>
  {
   return this.http.post<any>(`${this.serverName}/api/hospital/create`,hospital);
  }
  getHospital() :Observable<any>
  {
    return this.http.get<any>(`${this.serverName}/api/hospitals`);
  }
 
  addEquipment(equipment: any, hospitalId: any): Observable<any> {
    return this.http.post<any>(`${this.serverName}/api/hospital/equipment?hospitalId=${equipment.hospitalId}`, equipment);
  }

  getAllMaintenances(): Observable<any[]> {
    return this.http.get<any[]>(`${this.serverName}/api/technician/maintenance`);
  }
 
  updateMaintenance(maintenanceId: number, maintenance: any): Observable<any> {
    return this.http.put<any>(`${this.serverName}/api/technician/maintenance/update/${maintenanceId}`, maintenance);
  }

  getMaintenanceById(maintenanceId: number): Observable<any> {
    return this.http.get<any>(`${this.serverName}/api/technician/maintenance/${maintenanceId}`);
  }
  getAllHospitals(): Observable<any[]> {
    return this.http.get<any[]>(`${this.serverName}/api/hospitals`);
  }

  getEquipmentByHospital(hospitalId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.serverName}/api/hospital/equipment/${hospitalId}`);
  }

  scheduleMaintenance(equipmentId : number , data: any): Observable<any> {
    return this.http.post<any>(`${this.serverName}/api/hospital/maintenance/schedule?equipmentId=${equipmentId}`, data);
  }
 

  getorders():Observable<any>{
    return this.http.get<any>(`${this.serverName}/api/supplier/orders`);
  }

  UpdateOrderStatus(orderId:number,orderDTO:any):Observable<any>{
    return this.http.put<any>(`${this.serverName}/api/supplier/order/update/${orderId}`,orderDTO);
  }

  getEquipmentsByHospitalName(hospital:String):any{
    return this.http.get<any[]>(`${this.serverName}/api/hospitalname/equipment/${hospital}`);
  }

  requestEquipment(equipmentId:number, data: any){
    return this.http.post<any>(`${this.serverName}/api/hospital/order?equipmentId=${equipmentId}`, data);
  }
  getSuppliers(): Observable<number> {
    return this.http.get<number>(`${this.serverName}/api/supplier`);
  }
  getTechnicians(): Observable<number> {
    return this.http.get<number>(`${this.serverName}/api/technician`);
  }
  getEquipments(): Observable<number> {
    return this.http.get<number>(`${this.serverName}/api/equipment`);
  }
  getHospitalCount(): Observable<number> {
    return this.http.get<number>(`${this.serverName}/api/hospital`);
  }
  getOrderCount(): Observable<number> {
    return this.http.get<number>(`${this.serverName}/api/order`);
  }
  getMaintenanceCount(): Observable<number> {
    return this.http.get<number>(`${this.serverName}/api/maintenance`);
  }
  
}
 
