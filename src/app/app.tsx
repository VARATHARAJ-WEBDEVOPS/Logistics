import { IgrIconButton, IgrNavbar, IgrNavDrawer, IgrNavDrawerItem } from 'igniteui-react';
import { matchPath, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useRef } from 'react';
import styles from './app.module.css';
import createClassTransformer from './style-utils';
import '/src/app/base-view-styles.css';

export default function App() {
  const classes = createClassTransformer(styles);
  const navigate = useNavigate();
  const location = decodeURIComponent(useLocation().pathname);
  const isActive = (pattern: string) => !!matchPath({path: pattern}, location);
  const sideNavigationDrawer = useRef<IgrNavDrawer>(null);

  return (
    <>
      <div className={classes("column-layout master-view-container")}>
        <IgrNavbar className={classes("top-navigation-bar")}>
          <div style={{ display: 'contents' }} slot="start" onClick={() => sideNavigationDrawer?.current?.toggle()}>
            <IgrIconButton variant="flat">
              <span className={classes("material-icons")}>
                <span>menu</span>
              </span>
            </IgrIconButton>
          </div>
          <div className={classes("row-layout group")}>
            <h6 className={classes("h6")}>
              <span>Logistics ERP Systems</span>
            </h6>
          </div>
        </IgrNavbar>
        <div className={classes("row-layout shell-body-layout")}>
          <IgrNavDrawer open={true} position="relative" ref={sideNavigationDrawer} className={classes("side-navigation-drawer")}>
            <div style={{ display: 'contents' }} onClick={() => navigate(`/overview-dashboard`)}>
              <IgrNavDrawerItem active={isActive(`/overview-dashboard`)}>
                <div slot="content">Overview Dashboard</div>
              </IgrNavDrawerItem>
            </div>
            <div style={{ display: 'contents' }} onClick={() => navigate(`/shipments-tracker`)}>
              <IgrNavDrawerItem active={isActive(`/shipments-tracker`)}>
                <div slot="content">Shipments Pipeline</div>
              </IgrNavDrawerItem>
            </div>
            <div style={{ display: 'contents' }} onClick={() => navigate(`/inventory-grid`)}>
              <IgrNavDrawerItem active={isActive(`/inventory-grid`)}>
                <div slot="content">Stock Inventory</div>
              </IgrNavDrawerItem>
            </div>
          </IgrNavDrawer>
          <div className={classes("view-container")}>
            <Outlet></Outlet>
          </div>
        </div>
      </div>
    </>
  );
}
