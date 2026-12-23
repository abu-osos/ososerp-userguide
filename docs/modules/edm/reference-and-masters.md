# Reference data and masters

These pages keep shared codes and catalogs that other modules use. Unless noted, they appear when `edmNewMenus` is on. Location Master and Bank Master stay available when that flag is off.

Use [Working with masters](/modules/edm/working-with-masters) for search, filter, view, and delete.

## Reference Data Management

Route: `/edm/reference-data-management`. Select **Add Reference Data**.

On the record, use tabs **General**, **Values**, **Localization**, and **Reference Link**. General fields include Lookup Type, Reference Code, Description, and Ownership. You can **Make As System**, **Enable Hierarchy**, and **Enable Custom Fields**. Add values, including child values when hierarchy is on. **Share** is available when granted.

## UOM Master

Route: `/edm/uom-master`. Select **Add UOM**. Enter Code, Name, Class, Decimal Precision, Display Round Off, and Base UOM Flag.

## UOM Conversion

Route: `/edm/uom-conversion`. Select **Add UOM Conversion**. Set From UOM, To UOM, Class, Conversion Factor, Formula Type, and Decimal Precision. The reverse conversion is stored with the pair.

## Currency Master

Route: `/edm/currency-master`. Select **Add Currency**. Enter Currency Code, Currency Name, Symbol, and Decimal Precision. Use **Share** when granted.

## Currency Conversion

Route: `/edm/currency-conversion`. Select **Add Currency Conversion**. Set From Currency, To Currency, Rate Type, Rate Date, Source, Effective From, and Effective To.

## Location Master

Route: `/edm/master/location`. This page stays available when `edmNewMenus` is off.

Select **Add Location**. Enter Code, Short Code, Name, Company Name, Primary Address, Country, Location Type, and Email.

## Bank Master

Route: `/edm/master/bank-master`. This page stays available when `edmNewMenus` is off.

Select **Add Bank**. Enter Bank Code, Bank Name, and Swift Code. On the bank, use **Add Branch** for Branch Code and Branch Name.

## Bank Account

Route: `/edm/master/bank-account`. Select **Add Bank Account**. Enter Bank, Branch, Account Name, Account Number, Currency, and IBAN Number.

## Supplier Master

Route: `/edm/supplier-master`. Select **Add Supplier**. Enter Supplier Code, Supplier Name, Supplier Type, Country, Currency, and Credit Period (Days).

## Customer Master

Route: `/edm/customer-master`. Select **Add Customer Master**. Enter Customer Code, Customer Name, Customer Category, Currency, Credit Period(Days), and Country.

## Country Master

Route: `/edm/master/country-master`. Select **Add Country**. Enter Country Name, ISO codes, Nationality Name, Default Language, Time Zone, Default Currency, VAT Applicable, and Region. Upload a flag icon if needed.

## Geolocation Structure

Route: `/edm/geo-location-structure`. Select **Create Structure**. Set Country and Levels.

## Geolocation Hierarchy

Route: `/edm/geo-location-hierarchy`. Select **Add Hierarchy**. Set Country and Levels.

## Warehouse

Route: `/edm/master/warehouse`. Select **Add Warehouse**. Enter Code, Name, Type, Entity / Branch, and Storage. Mark Default when this warehouse is the default.

## Item Master

Route: `/edm/master/item-master`. Select **Add Item**. Enter Item Code, Item Type, Part No / Ref No, Item Description, UOM, categories, GL codes, and Primary Company.

## Related pages

- [Working with masters](/modules/edm/working-with-masters)
- [Company and enterprise structure](/modules/edm/enterprise-structure)
- [Address and finance setup](/modules/edm/address-and-finance)
