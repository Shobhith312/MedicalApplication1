import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpService } from '../../services/http.service';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {

  showError: boolean = false;
  errorMessage: any;
  showMessage: any;
  responseMessage: any;
  orderList: any[] = [];
  statusModel: any = { newStatus: null };
  status: any = '';
  statusList: string[] = [];
  showModal: boolean = false;
  searchText: string = '';
  page: number = 1;
  sortAscending: boolean = true;
  constructor(private orderService: HttpService, private router: Router) { }
  ngOnInit(): void {
    this.getOrders();
  }
  getOrders(): void {
    this.orderService.getorders().subscribe({
      next: (response) => {
        this.orderList = response;
        this.showError = false;
      },
      error: (error) => {
        this.showError = true;
        this.errorMessage = 'Failed to load orders.';
        console.error(error);
      }
    });
  }
  edit(order: any): void {
    this.showModal = true;
    this.statusModel = { orderId: order.id, newStatus: order.status };
  }
  closeModal(): void {
    this.showModal = false;
    this.statusModel = { newStatus: null };
  }
  update(orderId: number, statusClicked: string): void {
    const order = this.orderList.find(o => o.id === orderId);

    if (!order) {
      this.showError = true;
      this.errorMessage = 'Order not found.';
      return;
    }


    const orderDTO = {
      id: order.id,
      orderDate: order.orderDate,
      quantity: order.quantity,
      status: statusClicked,
      equipmentId: order.equipmentId 
    };

    this.orderService.UpdateOrderStatus(orderId, orderDTO).subscribe({
      next: (response) => {
        this.responseMessage = 'Status updated.';
        this.showMessage = true;
        this.showError = false;
        this.getOrders();
        this.closeModal();
      },
      error: (error) => {
        this.showError = true;
        this.errorMessage = 'Failed to update order status.';
        console.error(error);
      }
    });
  }

  get filteredOrders() {
    let filtered = this.orderList.filter(o =>
      o.equipmentName?.toLowerCase().includes(this.searchText.toLowerCase()) ||
      o.hospitalName?.toLowerCase().includes(this.searchText.toLowerCase())
    );
  
    return filtered.sort((a, b) => {
      const dateA = new Date(a.orderDate).getTime();
      const dateB = new Date(b.orderDate).getTime();
      return this.sortAscending ? dateA - dateB : dateB - dateA;
    });
  }
  
  sortOrderDate() {
    this.sortAscending = !this.sortAscending; 
  }
}