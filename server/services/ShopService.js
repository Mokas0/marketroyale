export class ShopService {
  constructor() {
    this.listings = new Map();
    this.nextListingId = 1;
  }

  createListing(playerId, jokerId, price) {
    const listingId = `listing_${this.nextListingId++}`;
    const listing = {
      id: listingId,
      sellerId: playerId,
      jokerId,
      price,
      createdAt: Date.now()
    };
    
    this.listings.set(listingId, listing);
    return listing;
  }

  purchaseListing(listingId, buyerId) {
    const listing = this.listings.get(listingId);
    
    if (!listing) {
      return { success: false, error: 'Listing not found' };
    }

    if (listing.sellerId === buyerId) {
      return { success: false, error: 'Cannot purchase your own listing' };
    }

    // Remove listing
    this.listings.delete(listingId);

    return {
      success: true,
      listing,
      buyerId
    };
  }

  getListings() {
    return Array.from(this.listings.values());
  }

  getListingsBySeller(sellerId) {
    return Array.from(this.listings.values())
      .filter(listing => listing.sellerId === sellerId);
  }
}

