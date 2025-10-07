import {
  Component,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  ElementRef,
} from '@angular/core';
import * as L from 'leaflet';
import { City, IRAN_CITIES } from '../data/cities-info';

// Fix default icon paths
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'assets/marker-icon-2x.png',
  iconUrl: 'assets/marker-icon.png',
  shadowUrl: 'assets/marker-shadow.png',
});

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css'],
})
export class MapComponent implements AfterViewInit, OnDestroy {
  @ViewChild('map', { static: true }) mapContainer!: ElementRef<HTMLDivElement>;
  private map!: L.Map;
  private markersLayer!: L.LayerGroup;

  // آرایه شهرها
  cities: City[] = IRAN_CITIES;

  constructor() {}

  ngAfterViewInit(): void {
    this.initMap();
    this.addAllCities(); // اضافه کردن مارکرهای همه شهرها
  }

  ngOnDestroy(): void {
    if (this.map) this.map.remove();
  }

  // ساخت نقشه
  private initMap(): void {
    const iranCenter: L.LatLngExpression = [32.4279, 53.688]; // مرکز ایران
    this.map = L.map(this.mapContainer.nativeElement, {
      center: iranCenter,
      zoom: 5,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(this.map);

    this.markersLayer = L.layerGroup().addTo(this.map);
  }

  // اضافه کردن یک مارکر برای هر شهر
  addCityMarker(city: City) {
    const marker = L.marker([city.lat, city.lng]);

    // وقتی روی مارکر کلیک شد، popup باز شود
    marker.on('click', () => {
      marker
        .bindPopup(
          `
        <b>${city.name}</b><br>
        population: ${city.population?.toLocaleString()}<br>
        ${city.info || ''}
      `
        )
        .openPopup();
    });

    marker.addTo(this.markersLayer);
  }

  // اضافه کردن همه شهرها
  addAllCities() {
    this.clearMarkers();
    this.cities.forEach((city) => this.addCityMarker(city));

    // جا دادن همه مارکرها داخل دید
    const layers = this.markersLayer.getLayers();
    if (layers.length) {
      const group = L.featureGroup(layers as L.Marker[]);
      if (group.getBounds().isValid())
        this.map.fitBounds(group.getBounds().pad(0.2));
    }
  }

  // پاک کردن مارکرها
  clearMarkers() {
    this.markersLayer.clearLayers();
  }
}
