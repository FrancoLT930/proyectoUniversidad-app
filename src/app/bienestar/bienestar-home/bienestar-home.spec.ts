import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BienestarHome } from './bienestar-home';

describe('BienestarHome', () => {
  let component: BienestarHome;
  let fixture: ComponentFixture<BienestarHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BienestarHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BienestarHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
