import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwitchWrapper } from './switch-wrapper';

describe('SwitchWrapper', () => {
  let component: SwitchWrapper;
  let fixture: ComponentFixture<SwitchWrapper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwitchWrapper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwitchWrapper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
