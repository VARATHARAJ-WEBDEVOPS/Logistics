import { IgrButton, IgrInput, IgrSelect, IgrSelectItem } from 'igniteui-react';
import { IgrColumn, IgrGrid } from 'igniteui-react-grids';
import { useState } from 'react';
import { useGetWarehouseInventory } from '../hooks/logistics-stats-warehouse-inventory-hooks';
import 'igniteui-react-grids/grids/combined.js';
import styles from './inventory-grid.module.css';
import createClassTransformer from '../style-utils';
import '/src/app/base-view-styles.css';

export default function InventoryGrid() {
  const classes = createClassTransformer(styles);
  const [value, setValue] = useState<string | undefined>();
  const { logisticsStatsWarehouseInventoryWarehouseInventory } = useGetWarehouseInventory();

  return (
    <>
      <div className={classes("column-layout inventory-grid-container")}>
        <div className={classes("row-layout inventory-main-row")}>
          <div className={classes("column-layout inventory-content-col")}>
            <div className={classes("row-layout inventory-header")}>
              <div className={classes("column-layout inventory-header-text")}>
                <h3 className={classes("content")}>
                  <span>Warehouse Stocks &amp; Inventory</span>
                </h3>
                <p className={classes("typography__body-1 content")}>
                  <span>Real-time stock audit, allocation, and threshold points across regional storage facilities.</span>
                </p>
              </div>
              <div className={classes("row-layout inventory-header-actions")}>
                <IgrButton type="button" className={classes("new-stock-button")}>
                  <span className={classes("material-icons")}>
                    <span>add</span>
                  </span>
                  <span>Add Stock Item</span>
                </IgrButton>
                <IgrButton variant="outlined" type="button" className={classes("new-stock-button")}>
                  <span>Stock Reallocation</span>
                </IgrButton>
              </div>
            </div>
            <div className={classes("row-layout inventory-filter-search")}>
              <IgrInput type="search" value={value} label="Search" placeholder="Search SKU, item name or storage bay..." outlined={true} onChange={(e) => setValue(e.detail)} className={classes("user-input")}>
                <span slot="prefix">
                  <span className={classes("material-icons icon-pl-7ojt")}>
                    <span>search</span>
                  </span>
                </span>
              </IgrInput>
              <div className={classes("row-layout inventory-filters")}>
                <IgrSelect outlined={true} label="Warehouse" placeholder="All Warehouses" className={classes("user-input")}>
                  <IgrSelectItem value="1" key="22100e0a-3104-45d2-88c2-b257a80ebbc0">
                    <span>Chicago Central</span>
                  </IgrSelectItem>
                  <IgrSelectItem value="2" key="8199a011-5f24-476d-95bf-2cf61dfc9265">
                    <span>Boston East</span>
                  </IgrSelectItem>
                  <IgrSelectItem value="3" key="39526aed-4459-4ffd-81e5-d84f535cbbc0">
                    <span>Denver West</span>
                  </IgrSelectItem>
                </IgrSelect>
                <IgrSelect outlined={true} label="Stock Status" placeholder="All Levels" className={classes("user-input")}>
                  <IgrSelectItem value="1" key="d15d0b1f-52d4-4cfc-95c9-f23035063589">
                    <span>In Stock</span>
                  </IgrSelectItem>
                  <IgrSelectItem value="2" key="f59b23cd-e53d-400a-b11f-aac55a09ac25">
                    <span>Low Stock</span>
                  </IgrSelectItem>
                  <IgrSelectItem value="3" key="9daa3c85-fe40-47bd-85a3-42242fe6f2ef">
                    <span>Reorder Point</span>
                  </IgrSelectItem>
                </IgrSelect>
              </div>
            </div>
            <IgrGrid data={logisticsStatsWarehouseInventoryWarehouseInventory} primaryKey="SKU" allowFiltering={true} filterMode="excelStyleFilter" width="100%" height="max-content" className={classes("ig-typography ig-scrollbar inventory-grid")}>
              <IgrColumn field="SKU" header="SKU SKU" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="ItemName" header="Item Name" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="Category" header="Category" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="Location" header="Warehouse Allocation" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="Quantity" header="Total Quantity" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="Unit" header="Storage Unit" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="ReorderPoint" header="Reorder Point" sortable={true} selectable={false}></IgrColumn>
              <IgrColumn field="Status" header="Inventory Status" sortable={true} selectable={false}></IgrColumn>
            </IgrGrid>
          </div>
        </div>
      </div>
    </>
  );
}
