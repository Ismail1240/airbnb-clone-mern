const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

// for upload image
const multer = require("multer"); //it will effect multi-part data
const { storage } = require("../cloudConfig.js");
// const upload = multer({ dest: "uploads/" });
const upload = multer({ storage });

// controller
const listingController = require("../controllers/listings.js");

// Index Route and // Create Route (Accept Post)

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("listing.image"),
    validateListing,
    wrapAsync(listingController.createListing)
  );
// .post(upload.single("listing[image][url]"), (req, res) => {
//   res.send(req.file);
// });

// New Route(this only takes to accept details page but not add)
router.get("/new", isLoggedIn, listingController.renderNewForm);

// Update Route and // Delete Route  ,//Show route
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image][url]"),

    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));

// Edit Route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.editListing)
);

module.exports = router;
