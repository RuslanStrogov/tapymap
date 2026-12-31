import { Component } from '@angular/core';
import { MessageService } from '../../providers/message-service';
import { Platform } from 'ionic-angular';
import { GoogleMap, GoogleMapsEvent } from 'ionic-native';
// class Spot {
//   data: Object;
//
//   constructor(data: Object) {
//     this.data = data;
//   }
// }
export var MapPage = (function () {
    function MapPage(platform, messageService) {
        this.platform = platform;
        this.messageService = messageService;
    }
    //ionViewDidLoad(){}
    // Load map only after view is initialize
    MapPage.prototype.ngAfterViewInit = function () {
        console.log('ngAfterViewInit');
        this.messageCanvas = document.getElementById("message_canvas");
        this.loadMap();
        this.loadMessages();
    };
    MapPage.prototype.loadMap = function () {
        // make sure to create following structure in your view.html file
        // <ion-content>
        //  <div #map id="map"></div>
        // </ion-content>
        var _this = this;
        // create a new map by passing HTMLElement
        this.mapCanvas = document.getElementById('map_canvas');
        this.map = new GoogleMap(this.mapCanvas);
        //this.map.on(plugin.google.maps.event.CAMERA_CHANGE, onMapCameraChanged);
        // this.map.on(GoogleMapsEvent.CAMERA_CHANGE).then(() => {
        //   this.renderCanvas();
        // });
        // this.map.addGroundOverlay({
        //   'url': this.messageCanvas.toDataURL(),
        //   'bounds': new GoogleMapsLatLng(43.0741904, -89.3809802),
        //   'opacity': 0.5
        // }).then(() => {
        //
        //   console.log('addGroundOverlay THEN');
        //
        //   this.map.showDialog();
        //   this.map.animateCamera({
        //     'target': new GoogleMapsLatLng(43.0741904, -89.3809802)
        //   });
        // });
        // listen to MAP_READY event
        this.map.one(GoogleMapsEvent.MAP_READY).then(function () {
            console.log('Map is ready!');
            _this.renderCanvas();
        });
        // create LatLng object
        //let ionic: GoogleMapsLatLng = new GoogleMapsLatLng(43.0741904, -89.3809802);
        // // create CameraPosition
        // let position: CameraPosition = {
        //   target: ionic,
        //   zoom: 18,
        //   tilt: 30
        // };
        // move the map's camera to position
        // map.moveCamera(position);
        // // create new marker
        // let markerOptions: GoogleMapsMarkerOptions = {
        //   position: ionic,
        //   title: 'Ionic'
        // };
        // map.addMarker(markerOptions)
        //   .then((marker: GoogleMapsMarker) => {
        //     marker.showInfoWindow();
        //   });
    };
    MapPage.prototype.loadMessages = function () {
        var _this = this;
        // Get all messages
        this.messageService.getMessages()
            .subscribe(function (messages) {
            console.log(messages);
            _this.messages = messages;
            console.log(messages);
        }, function (err) {
            // Log errors if any
            console.log(err);
        });
    };
    // ngOnChanges(changes: any) {
    //   // Listen to the 'list'emitted event so as populate the model
    //   // with the event payload
    //   EmitterService.get(this.listId).subscribe((messages: Message[]) => {
    //     this.loadMessages()
    //   });
    // }
    MapPage.prototype.renderCanvas = function () {
        var _this = this;
        console.log('renderCanvas');
        if (this.messages) {
            this.messages.forEach(function (message) {
                _this.appendToCanvas({ message: message });
            });
        }
    };
    MapPage.prototype.appendToCanvas = function (message) {
        console.log('appendToCanvas');
        //let ctx: CanvasRenderingContext2D = this.messageCanvas.getContext("2d");
        // ctx.fillStyle = "#00FF00";
        // ctx.fillRect(0, 0, 100, 100);
        //this.canvas message_canvas
        //let ctx = this.canvas.getContext('2d');
        // this.map.getCameraPosition(postion => {
        //
        // });
        // console.log(this.map);
        // console.log(message);
        //console.log(this.map.fromLatLngToPoint({'lat': message.lat, 'lng': message.lng}));
        // this.map.fromLatLngToPoint({'lat': message.lat, 'lng': message.lng}).then((result: any) => {
        //   console.log('fromLatLngToPoint');
        //   console.log(result);
        //   //let spot = new Spot({});
        // });
    };
    MapPage.decorators = [
        { type: Component, args: [{
                    selector: 'page-map',
                    templateUrl: 'map.html'
                },] },
    ];
    /** @nocollapse */
    MapPage.ctorParameters = [
        { type: Platform, },
        { type: MessageService, },
    ];
    return MapPage;
}());
