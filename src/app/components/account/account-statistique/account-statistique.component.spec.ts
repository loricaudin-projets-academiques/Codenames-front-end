import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountStatistiqueComponent } from './account-statistique.component';

describe('AccountStatistiqueComponent', () => {
  let component: AccountStatistiqueComponent;
  let fixture: ComponentFixture<AccountStatistiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountStatistiqueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountStatistiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
