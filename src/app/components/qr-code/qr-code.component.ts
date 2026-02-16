import { NgForOf, NgIf } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import QRCodeStyling, {
  DotType,
  CornerSquareType,
  CornerDotType, Mode, ErrorCorrectionLevel, ShapeType, TypeNumber
} from 'qr-code-styling';

@Component({
  selector: 'app-qr-code',
  standalone: true,
  templateUrl: './qr-code.component.html',
  styleUrls: ['./qr-code.component.scss'],
  imports: [
    MatSelectModule,
    MatFormFieldModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    FormsModule,
    NgForOf,
    MatExpansionPanel,
    MatAccordion,
    MatExpansionPanelHeader,
    MatSlideToggle,
    MatExpansionPanelTitle,
    NgIf
  ]
})
export class QrCodeComponent implements OnInit {

  @ViewChild('canvas', { static: true }) canvas!: ElementRef;
  qrCode!: QRCodeStyling;

  // Canvas/Data
  width = 300;
  height = 300;
  margin = 0;
  canvasType: 'canvas' | 'svg' = 'canvas';
  data = 'testing';

  // QR Options
  typeNumber: TypeNumber = 0; // 0 auto
  mode: Mode = 'Byte';
  errorCorrectionLevel: ErrorCorrectionLevel = 'M';

  // Image Options
  imageUrl = '';
  imageSize = 0.4;
  imageMargin = 0;
  hideBackgroundDots = true;
  crossOrigin: 'anonymous' | 'use-credentials' = 'anonymous';

  // Dots Options
  dotType: DotType = 'square';
  dotColor = '#000000';
  useDotGradient = false;
  dotGradientType: 'linear' | 'radial' = 'linear';
  dotGradientRotation = 0; // degrees
  dotGradientColorStops = [
    { offset: 0, color: '#000000' },
    { offset: 1, color: '#ffffff' },
  ];

  // Corners Square Options
  cornerSquareType: CornerSquareType = 'square';
  cornerSquareColor = '#000000';
  useCornerSquareGradient = false;
  cornerSquareGradientType: 'linear' | 'radial' = 'linear';
  cornerSquareGradientRotation = 0;
  cornerSquareGradientColorStops = [
    { offset: 0, color: '#000000' },
    { offset: 1, color: '#ffffff' },
  ];

  // Corners Dot Options
  cornerDotType: CornerDotType = 'dot';
  cornerDotColor = '#000000';
  useCornerDotGradient = false;
  cornerDotGradientType: 'linear' | 'radial' = 'linear';
  cornerDotGradientRotation = 0;
  cornerDotGradientColorStops = [
    { offset: 0, color: '#000000' },
    { offset: 1, color: '#ffffff' },
  ];

  // Background Options
  backgroundColor = '#ffffff';
  useBackgroundGradient = false;
  backgroundGradientType: 'linear' | 'radial' = 'linear';
  backgroundGradientRotation = 0;
  backgroundGradientColorStops = [
    { offset: 0, color: '#ffffff' },
    { offset: 1, color: '#000000' },
  ];

  // Shape
  shape: ShapeType = "square";

  ngOnInit(): void {
    this.initQRCode();
  }

  initQRCode(): void {
    this.qrCode = new QRCodeStyling({
      width: this.width,
      height: this.height,
      margin: this.margin,
      type: this.canvasType,
      data: this.data,
      qrOptions: {
        typeNumber: this.typeNumber,
        mode: this.mode,
        errorCorrectionLevel: this.errorCorrectionLevel,
      },
      image: this.imageUrl,
      imageOptions: {
        hideBackgroundDots: this.hideBackgroundDots,
        imageSize: this.imageSize,
        margin: this.imageMargin,
        crossOrigin: this.crossOrigin,
      },
      dotsOptions: this.buildDotsOptions(),
      cornersSquareOptions: this.buildCornerSquareOptions(),
      cornersDotOptions: this.buildCornerDotOptions(),
      backgroundOptions: this.buildBackgroundOptions(),
      shape: this.shape,
    });
    this.qrCode.append(this.canvas.nativeElement);
  }

  updateQRCode(): void {
    this.qrCode.update({
      width: this.width,
      height: this.height,
      margin: this.margin,
      type: this.canvasType,
      data: this.data,
      qrOptions: {
        typeNumber: this.typeNumber,
        mode: this.mode,
        errorCorrectionLevel: this.errorCorrectionLevel,
      },
      image: this.imageUrl,
      imageOptions: {
        hideBackgroundDots: this.hideBackgroundDots,
        imageSize: this.imageSize,
        margin: this.imageMargin,
        crossOrigin: this.crossOrigin,
      },
      dotsOptions: this.buildDotsOptions(),
      cornersSquareOptions: this.buildCornerSquareOptions(),
      cornersDotOptions: this.buildCornerDotOptions(),
      backgroundOptions: this.buildBackgroundOptions(),
      shape: this.shape,
    });
  }

  download(): void {
    this.qrCode.download({ name: 'qr', extension: 'png' }).then();
  }

  buildDotsOptions() {
    if (this.useDotGradient) {
      return {
        type: this.dotType,
        gradient: {
          type: this.dotGradientType,
          rotation: this.dotGradientRotation,
          colorStops: this.dotGradientColorStops,
        }
      };
    } else {
      return { type: this.dotType, color: this.dotColor };
    }
  }

  buildCornerSquareOptions() {
    if (this.useCornerSquareGradient) {
      return {
        type: this.cornerSquareType,
        gradient: {
          type: this.cornerSquareGradientType,
          rotation: this.cornerSquareGradientRotation,
          colorStops: this.cornerSquareGradientColorStops,
        }
      };
    } else {
      return { type: this.cornerSquareType, color: this.cornerSquareColor };
    }
  }

  buildCornerDotOptions() {
    if (this.useCornerDotGradient) {
      return {
        type: this.cornerDotType,
        gradient: {
          type: this.cornerDotGradientType,
          rotation: this.cornerDotGradientRotation,
          colorStops: this.cornerDotGradientColorStops,
        }
      };
    } else {
      return { type: this.cornerDotType, color: this.cornerDotColor };
    }
  }

  buildBackgroundOptions() {
    if (this.useBackgroundGradient) {
      return {
        gradient: {
          type: this.backgroundGradientType,
          rotation: this.backgroundGradientRotation,
          colorStops: this.backgroundGradientColorStops,
        }
      };
    } else {
      return { color: this.backgroundColor };
    }
  }
}
