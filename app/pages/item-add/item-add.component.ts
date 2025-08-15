import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item';

@Component({
  selector: 'app-item-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form class="card p-3 shadow-sm" [formGroup]="form" (ngSubmit)="onSubmit()">
      <h2 class="h5 mb-3">Add Item</h2>

      <div class="row g-3">
        <div class="col-md-4">
          <label class="form-label">ItemID</label>
          <input type="text" class="form-control" formControlName="ItemID">
          <div class="text-danger small" *ngIf="isInvalid('ItemID')">Required</div>
        </div>

        <div class="col-md-8">
          <label class="form-label">ItemName</label>
          <input type="text" class="form-control" formControlName="ItemName">
          <div class="text-danger small" *ngIf="isInvalid('ItemName')">Required</div>
        </div>

        <div class="col-md-6">
          <label class="form-label">MF</label>
          <input type="text" class="form-control" formControlName="MF">
        </div>

        <div class="col-md-4">
          <label class="form-label">CostPrice</label>
          <input type="number" class="form-control" formControlName="CostPrice" min="0" step="0.01">
          <div class="text-danger small" *ngIf="isInvalid('CostPrice')">≥ 0 and required</div>
        </div>

        <div class="col-md-4">
          <label class="form-label">SalePrice</label>
          <input type="number" class="form-control" formControlName="SalePrice" min="0" step="0.01">
          <div class="text-danger small" *ngIf="isInvalid('SalePrice')">≥ 0 and required</div>
        </div>

        <div class="col-md-4">
          <label class="form-label">Stock</label>
          <input type="number" class="form-control" formControlName="Stock" min="0" step="1">
          <div class="text-danger small" *ngIf="isInvalid('Stock')">≥ 0 and required</div>
        </div>
      </div>

      <div class="d-flex gap-2 mt-3">
        <button class="btn btn-primary" type="submit" [disabled]="loading || form.invalid">
          {{ loading ? 'Saving...' : 'Save Item' }}
        </button>
        <button class="btn btn-secondary" type="button" (click)="form.reset(defaults)" [disabled]="loading">Clear</button>
      </div>

      <div class="mt-3">
        <div class="alert alert-success py-2" *ngIf="successMsg">{{ successMsg }}</div>
        <div class="alert alert-danger  py-2" *ngIf="errorMsg">{{ errorMsg }}</div>
      </div>
    </form>
  `
})
export class ItemAddComponent {
  loading = false;
  successMsg = '';
  errorMsg = '';

  defaults: Item = {
    ItemID: '',
    ItemName: '',
    MF: '',
    CostPrice: 0,
    SalePrice: 0,
    Stock: 0
  };

  form;

  constructor(private fb: FormBuilder, private itemSvc: ItemService) {
    this.form = this.fb.nonNullable.group({
      ItemID: [this.defaults.ItemID, Validators.required],
      ItemName: [this.defaults.ItemName, Validators.required],
      MF: [this.defaults.MF],
      CostPrice: [this.defaults.CostPrice, [Validators.required, Validators.min(0)]],
      SalePrice: [this.defaults.SalePrice, [Validators.required, Validators.min(0)]],
      Stock: [this.defaults.Stock, [Validators.required, Validators.min(0)]],
    });
  }

  isInvalid(control: keyof typeof this.form.controls) {
    const c = this.form.controls[control];
    return c.invalid && (c.dirty || c.touched);
  }

  onSubmit() {
    this.successMsg = '';
    this.errorMsg = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const payload: Item = this.form.getRawValue();
    this.loading = true;

    this.itemSvc.addItem(payload).subscribe({
      next: (res) => {
        this.successMsg = 'Item saved successfully.';
        this.loading = false;
     
      },
      error: (err) => {
        this.errorMsg = 'Save failed. Please check the API and try again.';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
