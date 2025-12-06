import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { CartFabComponent } from './cart-fab.component';

describe('CartFabComponent', () => {
  let component: CartFabComponent;
  let fixture: ComponentFixture<CartFabComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [CartFabComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CartFabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
