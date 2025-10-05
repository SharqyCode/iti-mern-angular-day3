import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwitchCard } from './switch-card';

describe('SwitchCard', () => {
  let component: SwitchCard;
  let fixture: ComponentFixture<SwitchCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwitchCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwitchCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
