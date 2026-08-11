import { IgrAvatar, IgrBadge, IgrButton, IgrCard, IgrCardContent, IgrCardHeader } from 'igniteui-react';
import styles from './shipments-tracker.module.css';
import createClassTransformer from '../style-utils';
import '/src/app/base-view-styles.css';

export default function ShipmentsTracker() {
  const classes = createClassTransformer(styles);

  return (
    <>
      <div className={classes("column-layout shipments-tracker-container")}>
        <div className={classes("row-layout shipments-main-row")}>
          <div className={classes("column-layout shipments-content-col")}>
            <div className={classes("row-layout shipments-header")}>
              <div className={classes("column-layout shipments-header-text")}>
                <h3 className={classes("content")}>
                  <span>Shipments Pipeline Board</span>
                </h3>
                <p className={classes("typography__body-1 content")}>
                  <span>Manage dispatch workflows, monitor freight transitions and resolve delivery blockages.</span>
                </p>
              </div>
              <div className={classes("row-layout shipments-header-actions")}>
                <IgrButton type="button" className={classes("add-shipment-button")}>
                  <span className={classes("material-icons")}>
                    <span>add</span>
                  </span>
                  <span>New Shipment</span>
                </IgrButton>
                <IgrButton variant="outlined" type="button" className={classes("add-shipment-button")}>
                  <span>Pipeline Settings</span>
                </IgrButton>
              </div>
            </div>
            <div className={classes("row-layout shipments-kanban-row")}>
              <div className={classes("column-layout kanban-column-pending")}>
                <div className={classes("row-layout pending-title-row")}>
                  <h6 className={classes("pending-title-text")}>
                    <span>Pending Pickup</span>
                  </h6>
                  <IgrAvatar initials="3" shape="circle" className={classes("pending-count-badge pending-count-badge_1")}></IgrAvatar>
                </div>
                <div className={classes("column-layout pending-cards-col")}>
                  <IgrCard className={classes("pending-card-1")}>
                    <IgrCardHeader>
                      <div slot="thumbnail">
                        <IgrAvatar initials="CH" shape="circle"></IgrAvatar>
                      </div>
                      <h3 slot="title">
                        <span>SHP-9102</span>
                      </h3>
                      <h5 slot="subtitle">
                        <span>Midwest Distribution</span>
                      </h5>
                    </IgrCardHeader>
                    <IgrCardContent>
                      <div className={classes("column-layout pending-cc-1")}>
                        <p className={classes("typography__body-2 content")}>
                          <span>Route optimization and load verification in progress at Bay 4.</span>
                        </p>
                        <div className={classes("row-layout pending-details-1")}>
                          <p className={classes("typography__body-2 content")}>
                            <span>Oct 24, 08:00 AM</span>
                          </p>
                          <IgrBadge variant="warning" className={classes("pending-badge-1")}>
                            <span>Medium</span>
                          </IgrBadge>
                        </div>
                      </div>
                    </IgrCardContent>
                  </IgrCard>
                  <IgrCard className={classes("pending-card-1")}>
                    <IgrCardHeader>
                      <div slot="thumbnail">
                        <IgrAvatar initials="SF" shape="circle"></IgrAvatar>
                      </div>
                      <h3 slot="title">
                        <span>SHP-9105</span>
                      </h3>
                      <h5 slot="subtitle">
                        <span>Pacific Northwest</span>
                      </h5>
                    </IgrCardHeader>
                    <IgrCardContent>
                      <div className={classes("column-layout pending-cc-1")}>
                        <p className={classes("typography__body-2 content")}>
                          <span>Cargo loading scheduled. Heavy machinery components.</span>
                        </p>
                        <div className={classes("row-layout pending-details-1")}>
                          <p className={classes("typography__body-2 content")}>
                            <span>Oct 24, 10:30 AM</span>
                          </p>
                          <IgrBadge variant="danger" className={classes("pending-badge-1")}>
                            <span>High</span>
                          </IgrBadge>
                        </div>
                      </div>
                    </IgrCardContent>
                  </IgrCard>
                  <IgrCard className={classes("pending-card-1")}>
                    <IgrCardHeader>
                      <div slot="thumbnail">
                        <IgrAvatar initials="LA" shape="circle"></IgrAvatar>
                      </div>
                      <h3 slot="title">
                        <span>SHP-9110</span>
                      </h3>
                      <h5 slot="subtitle">
                        <span>Local Transit</span>
                      </h5>
                    </IgrCardHeader>
                    <IgrCardContent>
                      <div className={classes("column-layout pending-cc-1")}>
                        <p className={classes("typography__body-2 content")}>
                          <span>Documents pending digital signature from carrier agent.</span>
                        </p>
                        <div className={classes("row-layout pending-details-1")}>
                          <p className={classes("typography__body-2 content")}>
                            <span>Oct 25, 09:00 AM</span>
                          </p>
                          <IgrBadge variant="success" className={classes("pending-badge-1")}>
                            <span>Low</span>
                          </IgrBadge>
                        </div>
                      </div>
                    </IgrCardContent>
                  </IgrCard>
                  <IgrButton variant="flat" type="button" className={classes("new-pending-button")}>
                    <span className={classes("material-icons")}>
                      <span>add</span>
                    </span>
                    <span>New</span>
                  </IgrButton>
                </div>
              </div>
              <div className={classes("column-layout kanban-column-pending")}>
                <div className={classes("row-layout pending-title-row")}>
                  <h6 className={classes("pending-title-text")}>
                    <span>In Transit</span>
                  </h6>
                  <IgrAvatar initials="2" shape="circle" className={classes("pending-count-badge pending-count-badge_2")}></IgrAvatar>
                </div>
                <div className={classes("column-layout pending-cards-col")}>
                  <IgrCard className={classes("pending-card-1")}>
                    <IgrCardHeader>
                      <div slot="thumbnail">
                        <IgrAvatar initials="NY" shape="circle"></IgrAvatar>
                      </div>
                      <h3 slot="title">
                        <span>SHP-9080</span>
                      </h3>
                      <h5 slot="subtitle">
                        <span>East Coast Express</span>
                      </h5>
                    </IgrCardHeader>
                    <IgrCardContent>
                      <div className={classes("column-layout pending-cc-1")}>
                        <p className={classes("typography__body-2 content")}>
                          <span>Currently on Interstate 90 East. Driver reports normal transit speed.</span>
                        </p>
                        <div className={classes("row-layout pending-details-1")}>
                          <p className={classes("typography__body-2 content")}>
                            <span>ETA Today, 04:00 PM</span>
                          </p>
                          <IgrBadge variant="danger" className={classes("pending-badge-1")}>
                            <span>High</span>
                          </IgrBadge>
                        </div>
                      </div>
                    </IgrCardContent>
                  </IgrCard>
                  <IgrCard className={classes("pending-card-1")}>
                    <IgrCardHeader>
                      <div slot="thumbnail">
                        <IgrAvatar initials="TX" shape="circle"></IgrAvatar>
                      </div>
                      <h3 slot="title">
                        <span>SHP-9042</span>
                      </h3>
                      <h5 slot="subtitle">
                        <span>Southern Logistics</span>
                      </h5>
                    </IgrCardHeader>
                    <IgrCardContent>
                      <div className={classes("column-layout pending-cc-1")}>
                        <p className={classes("typography__body-2 content")}>
                          <span>Departed Dallas Hub. Multi-drop food grade shipment.</span>
                        </p>
                        <div className={classes("row-layout pending-details-1")}>
                          <p className={classes("typography__body-2 content")}>
                            <span>ETA Oct 25, 02:00 PM</span>
                          </p>
                          <IgrBadge variant="warning" className={classes("pending-badge-1")}>
                            <span>Medium</span>
                          </IgrBadge>
                        </div>
                      </div>
                    </IgrCardContent>
                  </IgrCard>
                  <IgrButton variant="flat" type="button" className={classes("new-pending-button")}>
                    <span className={classes("material-icons")}>
                      <span>add</span>
                    </span>
                    <span>New</span>
                  </IgrButton>
                </div>
              </div>
              <div className={classes("column-layout kanban-column-pending")}>
                <div className={classes("row-layout pending-title-row")}>
                  <h6 className={classes("pending-title-text")}>
                    <span>Delivered</span>
                  </h6>
                  <IgrAvatar initials="2" shape="circle" className={classes("pending-count-badge pending-count-badge_3")}></IgrAvatar>
                </div>
                <div className={classes("column-layout pending-cards-col")}>
                  <IgrCard className={classes("pending-card-1")}>
                    <IgrCardHeader>
                      <div slot="thumbnail">
                        <IgrAvatar initials="MA" shape="circle"></IgrAvatar>
                      </div>
                      <h3 slot="title">
                        <span>SHP-8812</span>
                      </h3>
                      <h5 slot="subtitle">
                        <span>Northeast Hub</span>
                      </h5>
                    </IgrCardHeader>
                    <IgrCardContent>
                      <div className={classes("column-layout pending-cc-1")}>
                        <p className={classes("typography__body-2 content")}>
                          <span>Successfully received and stored at Boston Warehouse B.</span>
                        </p>
                        <div className={classes("row-layout pending-details-1")}>
                          <p className={classes("typography__body-2 content")}>
                            <span>Completed today, 10:45 AM</span>
                          </p>
                          <IgrBadge variant="success" className={classes("pending-badge-1")}>
                            <span>Low</span>
                          </IgrBadge>
                        </div>
                      </div>
                    </IgrCardContent>
                  </IgrCard>
                  <IgrCard className={classes("pending-card-1")}>
                    <IgrCardHeader>
                      <div slot="thumbnail">
                        <IgrAvatar initials="IL" shape="circle"></IgrAvatar>
                      </div>
                      <h3 slot="title">
                        <span>SHP-8790</span>
                      </h3>
                      <h5 slot="subtitle">
                        <span>Central Hubs</span>
                      </h5>
                    </IgrCardHeader>
                    <IgrCardContent>
                      <div className={classes("column-layout pending-cc-1")}>
                        <p className={classes("typography__body-2 content")}>
                          <span>Bulk warehouse raw material logistics completed with signature.</span>
                        </p>
                        <div className={classes("row-layout pending-details-1")}>
                          <p className={classes("typography__body-2 content")}>
                            <span>Completed Oct 23</span>
                          </p>
                          <IgrBadge variant="success" className={classes("pending-badge-1")}>
                            <span>Low</span>
                          </IgrBadge>
                        </div>
                      </div>
                    </IgrCardContent>
                  </IgrCard>
                  <IgrButton variant="flat" type="button" className={classes("new-pending-button")}>
                    <span className={classes("material-icons")}>
                      <span>add</span>
                    </span>
                    <span>New</span>
                  </IgrButton>
                </div>
              </div>
              <div className={classes("column-layout kanban-column-pending")}>
                <div className={classes("row-layout pending-title-row")}>
                  <h6 className={classes("pending-title-text")}>
                    <span>Delayed</span>
                  </h6>
                  <IgrAvatar initials="1" shape="circle" className={classes("pending-count-badge pending-count-badge_4")}></IgrAvatar>
                </div>
                <div className={classes("column-layout pending-cards-col")}>
                  <IgrCard className={classes("pending-card-1")}>
                    <IgrCardHeader>
                      <div slot="thumbnail">
                        <IgrAvatar initials="CO" shape="circle"></IgrAvatar>
                      </div>
                      <h3 slot="title">
                        <span>SHP-8740</span>
                      </h3>
                      <h5 slot="subtitle">
                        <span>Mountain Region</span>
                      </h5>
                    </IgrCardHeader>
                    <IgrCardContent>
                      <div className={classes("column-layout pending-cc-1")}>
                        <p className={classes("typography__body-2 content")}>
                          <span>Held at Denver Terminal due to winter storm. Rerouting alternatives under review.</span>
                        </p>
                        <div className={classes("row-layout pending-details-1")}>
                          <p className={classes("typography__body-2 content")}>
                            <span>Delayed (+12h)</span>
                          </p>
                          <IgrBadge variant="danger" className={classes("pending-badge-1")}>
                            <span>High</span>
                          </IgrBadge>
                        </div>
                      </div>
                    </IgrCardContent>
                  </IgrCard>
                  <IgrButton variant="flat" type="button" className={classes("new-pending-button")}>
                    <span className={classes("material-icons")}>
                      <span>add</span>
                    </span>
                    <span>New</span>
                  </IgrButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
