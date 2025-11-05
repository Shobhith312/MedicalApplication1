import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { HttpService } from '../../services/http.service';
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-requestequipment',
  templateUrl: './requestequipment.component.html',
  styleUrls: ['./requestequipment.component.scss']
})
export class RequestequipmentComponent implements OnInit {
  itemForm!: FormGroup;
  formModel: any = { status: null };
  showError: boolean = false;
  errorMessage: any;
  hospitalList: any[] = [];
  assignModel: any = {};
  showMessage: any;
  responseMessage: any;
  equipmentList: any[] = [];
 
  constructor(private fb: FormBuilder, private httpService: HttpService, private router:Router) {}
 
  ngOnInit(): void {
    this.itemForm = this.fb.group({
      hospitalId: ['', Validators.required],
      quantity: [null, [Validators.required, Validators.min(1)]],
      equipment: ['', Validators.required],
      status: ['', Validators.required],
      orderDate: ['', [Validators.required, this.dateValidator]]
    });
 
    this.getHospital();
  }
 
  getHospital(): void {
    this.httpService.getAllHospitals().subscribe({
      next: (response) => {
        this.hospitalList = response;
      },
      error: (err) => {
        console.error(err);
        setTimeout(() => {
          this.showError = true;
          this.errorMessage = 'Error loading hospital details';
        }, 1500); 
      }
    });
  }
 
  dateValidator(control: AbstractControl): ValidationErrors | null {
    const selectedDate = new Date(control.value);
    const today = new Date();
 
    selectedDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0)
 
    if (selectedDate < today) {
      return { invalidDate: true };
    }
    return null;
  }
 
  onHospitalSelect(): void {
    const hospitalId = this.itemForm.get('hospitalId')?.value;
    if (hospitalId) {
      this.httpService.getEquipmentByHospital(hospitalId).subscribe({
        next: (data) => this.equipmentList = data,
        error: () => {
          this.showError = true;
          this.errorMessage = 'Failed to load equipment';
        }
      });
    }
  }
 
  onSubmit(): void {
    if (this.itemForm.valid) {
      const formData = {
        quantity: this.itemForm.get('quantity')?.value,
        status: this.itemForm.get('status')?.value,
        orderDate:this.itemForm.get('orderDate')?.value
      };
 
      console.log('Submitting:', formData);

        this.httpService.requestEquipment(this.itemForm.get('equipment')?.value, formData).subscribe({
        next: () => {
          this.showMessage = true;
          this.responseMessage = 'Equipment request submitted successfully!';          
          this.itemForm.reset({
            hospitalId: '',
            equipment: '',
            quantity: '',
            status: '',
            orderDate: ''
          });
          setTimeout(() => {
            this.showMessage = false;
            this.responseMessage = '';
            this.router.navigate(['/requestequipment']);
          }, 1500);
 
        },
        error: (err) => {
          console.error('Error details:', err);
          this.showError = true;
          this.errorMessage = 'Failed to request equipment';
        }
      });
    } else {
      this.showError = true;
      this.errorMessage = 'Please fill all required fields correctly.';
    }
  }
 
}
 
