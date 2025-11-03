import { AfterViewInit, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ApiserviceService } from 'src/app/apiservice.service';
import { Router } from '@angular/router';
import { ContactFormComponent } from '../../../plan-core/component/contact-form/contact-form.component';
import { ContactFormResponseComponent } from '../../../plan-core/component/contact-form-response/contact-form-response.component';
import { PaymentFormComponent } from '../../../plan-core/component/payment-form/payment-form.component';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-ic2025-hero',
  templateUrl: './ic2025-hero.component.html',
  styleUrls: ['./ic2025-hero.component.scss']
})
export class Ic2025HeroComponent implements OnInit, AfterViewInit {

  private dialogOpen = false;
  loginForm!: FormGroup;
  constructor(private fb: FormBuilder,
    private apiService: ApiserviceService,
    private dialog: MatDialog,
    private router: Router) {

  }

  ngOnInit(): void {
    this.initializeForm();
  }
  ngAfterViewInit(): void {
    gsap.from('.ambedkar-img', {
      scale: 0.95,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.ambedkar-img', start: 'top 80%' }
    });

    gsap.from(['.quiz-logo', '.text-orange', '.text-lighter', '.text-green'], {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.quiz-logo', start: 'top 90%' }
    });

    gsap.from('.btn-register, .btn-enquire', {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
      scrollTrigger: { trigger: '.btn-register', start: 'top 95%' }
    });

    gsap.from('.quiz-section ul li', {
      x: -30,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.quiz-section ul', start: 'top 90%' }
    });

    gsap.from('.left-box span', {
      x: -100,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.prize-box', start: 'top 90%' }
    });

    gsap.from('.prize-img', {
      scale: 0.9,
      opacity: 0,
      duration: 1,
      ease: 'elastic.out(1, 0.5)',
      scrollTrigger: { trigger: '.prize-img', start: 'top 90%' }
    });
  }
  onScroll() {
    if (!this.dialogOpen) {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.min(100, Math.round((scrollTop / docHeight) * 100));
    }
  }

  initializeForm(): void {
    this.loginForm = this.fb.group({
      userName: ['', [Validators.required, Validators.pattern('^[a-zA-Z. ]+$')]],
      userEmail: ['', [Validators.required, Validators.email]],
      userMobile: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]]
    });
  }

  openDialog(): void {
    this.dialogOpen = true;
    const dialogRef = this.dialog.open(ContactFormComponent, {
      panelClass: 'custom-modalbox',
      data: { status: '', message: '76indianconstitution' }
    });
    dialogRef.afterClosed().subscribe(() => {
      this.dialogOpen = false;
    });
  }
  onSubmit(): void {
    this.loginForm.markAllAsTouched();
    if (!this.loginForm.valid) return;

    const formData = this.loginForm.value;

    this.apiService.Current_Affairs_Quiz_Enquiry(formData).subscribe((res: any) => {
      const dialogData = res.Message === ' Entry is added successfully..'
        ? { heading: 'Success', message: 'Request Submitted Successfully' }
        : { heading: 'Invalid', message: 'Email or Mobile number is already registered' };

      const dialogRef = this.dialog.open(ContactFormResponseComponent, {
        panelClass: 'custom-modalbox',
        data: { status: '', ...dialogData }
      });
      dialogRef.afterClosed().subscribe(() => {
        this.dialogOpen = false;
      });

      if (res.Message === ' Entry is added successfully..') {
        this.loginForm.reset();
      }
    });
  }

  // fetchData(): void {
  //   this.dialogOpen = true;
  //   const PlanCode = 'PLA202509D128';
  //   const PlanName = '50 Days Challenge';
  //   const PlanAmount = '250';

  //   const postData = { planCode: PlanCode };

  //   this.apiService.showcoupencode(postData).subscribe((res: any) => {
  //     this.router.navigate(['/Payment'], {
  //       state: {
  //         data: {
  //           plancode: PlanCode,
  //           planname: PlanName,
  //           planamount: PlanAmount,
  //           status: res.status
  //         }
  //       }
  //     });
  //   });
  // }
  fetchData(): void {
    const PlanCode = 'PLA202509D128';
    const PlanName = '50 Days Challenge';
    const PlanAmount = '250';

    const postData = { planCode: PlanCode };

    this.apiService.showcoupencode(postData).subscribe((res: any) => {
      // ✅ open the PaymentFormComponent as a popup
      const dialogRef = this.dialog.open(PaymentFormComponent, {
        panelClass: 'custom-modalbox',
        disableClose: false,
        data: {
          plancode: PlanCode,
          planname: PlanName,
          planamount: PlanAmount,
          status: res.status
        }
      });

      dialogRef.afterClosed().subscribe(result => {
        console.log('Payment popup closed');
      });
    });
  }

}
