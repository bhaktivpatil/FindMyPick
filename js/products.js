/* ADD PRODUCTS HERE. Copy an object and change its values. */
const products = [
  {
    id: 1,
    name: "Geroo Luxe Ombre Zari Saree",
    store: "Myntra",
    category: "Ethnic",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_001.JPG",
    affiliateLink: "https://www.myntra.com/mailers/sarees/geroo-luxe/geroo-luxe-yellow-&-pink-ombre-zari-saree/31901961/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 2,
    name: "Lulu & Sky Corset Top",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_002.JPG",
    affiliateLink: "https://www.myntra.com/mailers/tops/lulu-&-sky/lulu-&-sky-blue-sweetheart-neck-corset-top/28280220/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 3,
    name: "StyleCast Women Casual Shirt",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_003.JPG",
    affiliateLink: "https://www.myntra.com/mailers/shirts/stylecast/stylecast-women-casual-shirt/37585267/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 4,
    name: "StyleCast A-Line Maxi Skirt",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_004.JPG",
    affiliateLink: "https://www.myntra.com/mailers/skirts/stylecast-x-revolte/stylecast-x-revolte-printed-a-line-maxi-skirts/38413010/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 5,
    name: "TAILORMADE CLOTHING Dress",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_005.JPG",
    affiliateLink: "https://www.myntra.com/mailers/co-ords/tailormade-clothing/tailormade-clothing-fit-&-flare-dress/32362701/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 6,
    name: "Zucchini Floral Print Mini Dress",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_006.JPG",
    affiliateLink: "https://www.myntra.com/mailers/dresses/zucchini/zucchini-floral-print-fit-&-flare-mini-dress/38543927/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 7,
    name: "LULU & SKY Women Print Dress",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_007.JPG",
    affiliateLink: "https://www.myntra.com/mailers/dresses/lulu-&-sky/lulu-&-sky-women-v-neck-graphic-print-dress/35507521/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 8,
    name: "Zari Border Organza Saree",
    store: "Amazon",
    category: "Ethnic",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_008.JPG",
    affiliateLink: "https://link.amazon/B03gM5B9x"
  },
  {
    id: 9,
    name: "StyleCast Casual Shirt",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_009.JPG",
    affiliateLink: "https://www.myntra.com/mailers/shirts/stylecast/stylecast-women-standard-checked-casual-shirt/44042530/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 10,
    name: "ATELIER REBEL Top",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_010.JPG",
    affiliateLink: "https://www.myntra.com/mailers/tops/atelier-rebel/atelier-rebel-top/44607392/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 11,
    name: "StyleCast Top",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_011.JPG",
    affiliateLink: "https://www.myntra.com/mailers/tops/stylecast/stylecast-top/30564999/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 12,
    name: "Xpose Skinny Fit Denim Shorts",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_012.JPG",
    affiliateLink: "https://www.myntra.com/mailers/shorts/xpose/xpose-women-blue-washed-skinny-fit-denim-shorts/9937185/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 13,
    name: "StyleCast Striped Cap Sleeves Top",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_013.JPG",
    affiliateLink: "https://www.myntra.com/mailers/tops/stylecast/stylecast-women-striped-cap-sleeves-top/34541700/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 14,
    name: "STREET 9 Cotton Denim Crop Top",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_014.JPG",
    affiliateLink: "https://www.myntra.com/mailers/tops/street-9/street-9-blue-solid-flutter-sleeves-indigo-pure-cotton-denim-regular-crop-top/14136228/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 15,
    name: "HAUTEMODA Winter Trench Coat",
    store: "Amazon",
    category: "Coats & Blazers",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_015.JPG",
    affiliateLink: "https://link.amazon/B04dUH8xM"
  },
  {
    id: 16,
    name: "JC Collection Maxi Dress",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_016.JPG",
    affiliateLink: "https://www.myntra.com/mailers/dresses/jc-collection/jc-collection-self-design-square-neck--maxi-dress/29367854/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 17,
    name: "Blue Ronin Formal Blazer",
    store: "Myntra",
    category: "Coats & Blazers",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_017.JPG",
    affiliateLink: "https://www.myntra.com/mailers/blazers/blue-ronin/blue-ronin-stylish-single-breasted-formal-blazer/35875214/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 18,
    name: "Pure Chiffon Plain Saree",
    store: "Myntra",
    category: "Ethnic",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_018.JPG",
    affiliateLink: "https://link.amazon/B055cqstm"
  },
  {
    id: 19,
    name: "Saree mall Ombre Sarees",
    store: "Amazon",
    category: "Ethnic",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_019.JPG",
    affiliateLink: "https://www.myntra.com/mailers/sarees/saree-mall/saree-mall-ombre-sarees/24262372/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 20,
    name: "Urbanic Cover Up Swim Dress",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_020.JPG",
    affiliateLink: "https://www.myntra.com/mailers/swimwear/urbanic/urbanic-women-blue-&-brown-geometric-print-open-front-cover-up-swim-dress/15631024/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 21,
    name: "SCORPIUS High Slit Maxi Top",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_021.JPG",
    affiliateLink: "https://www.myntra.com/mailers/tops/scorpius/scorpius-brown-&-red-floral-high-slit-maxi-top/10718520/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 22,
    name: "Floral Print Fit and Flare Dress",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_022.JPG",
    affiliateLink: "https://www.myntra.com/mailers/dresses/clorals/clorals-women-cream-coloured-&-mustard-yellow-floral-print-fit-and-flare-dress/10719852/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 23,
    name: "Miss Mosa By Akanksha Maxi Dress",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_023.JPG",
    affiliateLink: "https://www.myntra.com/mailers/dresses/miss-mosa-by-akanksha/miss-mosa-by-akanksha--women-maroon-hay-luxe-pleated-flowy-maxi-dress/31943597/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  },
  {
    id: 24,
    name: "Molcha Sleeveless Saree Blouse",
    store: "Myntra",
    category: "Casual",
    trending: true,
    image: "..\\FindMyPick\\public\\IMG_024.JPG",
    affiliateLink: "https://www.myntra.com/mailers/saree-blouse/molcha/molcha-women-pack-of-2-black-&-off-white-solid-mandarin-collar-sleeveless-saree-blouse/19190140/buy?utm_source=ugc_affiliate&utm_medium=social_share_pdp&utm_campaign=BbQH6QketkPh6Hqd&shared=true&affiliate_id=BbQH6QketkPh6Hqd"
  }
];
