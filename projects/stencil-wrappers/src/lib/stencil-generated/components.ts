/* tslint:disable */
/* auto-generated angular directive proxies */
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Output, NgZone } from '@angular/core';

import { ProxyCmp } from './angular-component-lib/utils';

import type { Components } from 'payment-card/components';

import { defineCustomElement as definePaymentCardElement } from 'payment-card/components/payment-card-element.js';
@ProxyCmp({
  defineCustomElementFn: definePaymentCardElement
})
@Component({
  selector: 'payment-card-element',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: [],
  outputs: ['payment-token'],
})
export class PaymentCardElement {
  protected el: HTMLPaymentCardElementElement;
  @Output() paymentToken = new EventEmitter<CustomEvent<{ token: string }>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface PaymentCardElement extends Components.PaymentCardElement {

  'payment-token': EventEmitter<CustomEvent<{ token: string }>>;
}


