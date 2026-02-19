import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcademicoHome } from './academico-home';

describe('AcademicoHome', () => {
  let component: AcademicoHome;
  let fixture: ComponentFixture<AcademicoHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AcademicoHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcademicoHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
