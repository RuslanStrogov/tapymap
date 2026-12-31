export var Message = (function () {
    function Message(id, author, geohash, id_author, created_at, lng, lat, text) {
        this.id = id;
        this.author = author;
        this.geohash = geohash;
        this.id_author = id_author;
        this.created_at = created_at;
        this.lng = lng;
        this.lat = lat;
        this.text = text;
    }
    return Message;
}());
