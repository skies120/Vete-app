import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appUpcoming]'
})
export class UpcomingDirective implements OnInit {
  @Input('appUpcoming') date!: string | Date;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    const d = new Date(this.date);
    const now = new Date();
    const diff = d.getTime() - now.getTime();
    // if within 48 hours, add 'upcoming' class
    if (diff > 0 && diff < 48 * 60 * 60 * 1000) {
      this.el.nativeElement.classList.add('upcoming');
    }
  }
}
