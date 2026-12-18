import { Modal } from '../UI/modal.js';
import { Map } from '../UI/map.js';
import { getCoordFromAddress, getAddressFromCoords } from '../Utility/location.js';

class PlaceFinder {
    constructor() {
        const addressForm = document.querySelector('form');
        const locateUserBtn = document.getElementById('locate-btn');

        this.shareBtn = document.getElementById('share-btn');

        this.shareBtn.addEventListener('click', this.sharePlaceHandler);
        locateUserBtn.addEventListener('click', this.locateUserHandler.bind(this));
        addressForm.addEventListener('submit', this.findAddressHandler.bind(this));
    }

    sharePlaceHandler() {
        const shareLinkInputElement = document.getElementById('share-link');
        if (!navigator.clipboard) {
            shareLinkInputElement.select();
            return;
        }

        navigator.clipboard.writeText(shareLinkInputElement.value).then(() => {
            alert('Copied Input Clipboard!');
        })
        .catch(err => {
            console.log(err);
            shareLinkInputElement.select();
        })
    }

    selectPlace(coordinates, address) {
        if (this.map) {
            this.map.render(coordinates);
        } else {
            this.map = new Map(coordinates);
        }

        this.shareBtn.disabled = false;
        const shareLinkInputElement = document.getElementById('share-link');
        shareLinkInputElement.value = `${location.origin}/my-place?address=${encodeURI(address)}&lat=${coordinates.lat}&lng=${coordinates.lng}`
    }

    locateUserHandler() {
        if (!navigator.geolocation) {
            alert('Location Feature is NOT Available in Your Browser! PLEASE Use a More Modern Browser or Manually Enter an Address.');
            return;
        }

        const modal = new Modal('loading-modal-content', 'Location Loading - Please Wait...');
        modal.show();

        navigator.geolocation.getCurrentPosition(async successResult => {
            // modal.hide();
            const coordinates = {
                lat: successResult.coords.latitude,
                lng: successResult.coords.longitude
            };
            const address = await getAddressFromCoords(coordinates);
            modal.hide();

            console.log(coordinates);
            this.selectPlace(coordinates, address);
        }, error => {
            modal.hide();
            alert('Could NOT Location You Unfortunately! PLEASE Enter an Address Manually.');
        });
    }

    async findAddressHandler(event) {
        event.preventDefault();
        const address = event.target.querySelector('input').value;

        if (!address || address.trim().length === 0) {
            alert('Invalid Address Entered! PLEASE Try Again!');
            return;
        }

        const modal = new Modal('loading-modal-content', 'Location Loading - Please Wait...');
        modal.show();

        try {
            const coordinates = await getCoordFromAddress(address);
            this.selectPlace(coordinates, address);
        } catch (err) {
            alert(err.message);
        }

        modal.hide();
    }
}

const placeFinder = new PlaceFinder();