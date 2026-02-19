import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BibliotecaHome } from './biblioteca-home';

describe('BibliotecaHome', () => {
  let component: BibliotecaHome;
  let fixture: ComponentFixture<BibliotecaHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BibliotecaHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BibliotecaHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
