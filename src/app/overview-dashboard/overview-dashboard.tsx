import { default as ReactApexChart } from 'react-apexcharts';
import { IgrAvatar, IgrButton, IgrCard, IgrCardContent, IgrInput, IgrList, IgrListItem, IgrSelect, IgrSelectItem } from 'igniteui-react';
import { IgrColumn, IgrGrid } from 'igniteui-react-grids';
import { useEffect, useState } from 'react';
import { ApexOptions } from 'apexcharts';
import { useGetActiveDispatches } from '../hooks/logistics-stats-ds-hooks';
import { useGetShipmentMonthlyTrends } from '../hooks/logistics-stats-dsshipment-monthly-trends-hooks';
import 'igniteui-react-grids/grids/combined.js';
import styles from './overview-dashboard.module.css';
import createClassTransformer from '../style-utils';
import '/src/app/base-view-styles.css';

export default function OverviewDashboard() {
  const classes = createClassTransformer(styles);
  const options: ApexOptions = {
    title: {
      text: 'Deliveries vs Transit Time'
    },
    xaxis: {
      title: {
        text: 'Month'
      }
    },
    yaxis: {
      title: {
        text: 'Deliveries'
      }
    },
    chart: {
      background: 'theme:surface-500',
      zoom: {
        enabled: false
      },
      toolbar: {
        show: false
      },
      fontFamily: 'var(--ig-font-family)'
    },
    legend: {
      show: true
    },
    markers: {
      size: 6
    },
    dataLabels: {
      enabled: false
    }
  };
  const [timelineActivityListSelectedItem, setTimelineActivityListSelectedItem] = useState<string | undefined>();
  const [value, setValue] = useState<string | undefined>();
  const { logisticsStatsDSShipmentMonthlyTrendsShipmentMonthlyTrends: shipmentMonthlyTrends } = useGetShipmentMonthlyTrends();
  const { logisticsStatsDSActiveDispatches } = useGetActiveDispatches();
  const [series, setSeries] = useState<ApexAxisChartSeries>(getSeries);

  useEffect(() => {
    setSeries(getSeries());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shipmentMonthlyTrends]);

  function getSeries(): ApexAxisChartSeries {
    return [
      {
        name: 'DeliveredCount',
        data: shipmentMonthlyTrends,
        parsing: {
          x: 'Month',
          y: [
            'DeliveredCount'
          ]
        }
      },
      {
        name: 'AvgTransitDays',
        data: shipmentMonthlyTrends,
        parsing: {
          x: 'Month',
          y: [
            'AvgTransitDays'
          ]
        }
      }
    ];
  }

  return (
    <>
      <div className={classes("column-layout overview-dashboard-container")}>
        <div className={classes("row-layout overview-main-row")}>
          <div className={classes("column-layout overview-content-col")}>
            <div className={classes("row-layout overview-page-header")}>
              <div className={classes("column-layout overview-header-text")}>
                <p className={classes("typography__overline overview-eyebrow")}>
                  <span>ERP CONTROL CENTER</span>
                </p>
                <h3 className={classes("content")}>
                  <span>Logistics Operations Control</span>
                </h3>
                <p className={classes("typography__body-1 overview-subtitle")}>
                  <span>Real-time oversight of shipments, warehouse allocation, delivery efficiency, and fleet management.</span>
                </p>
              </div>
              <div className={classes("row-layout overview-header-actions")}>
                <IgrButton variant="outlined" type="button" className={classes("export-report-button")}>
                  <span className={classes("material-icons")}>
                    <span>download</span>
                  </span>
                  <span>Export Data</span>
                </IgrButton>
                <IgrButton type="button" className={classes("export-report-button")}>
                  <span className={classes("material-icons")}>
                    <span>local_shipping</span>
                  </span>
                  <span>New Dispatch</span>
                </IgrButton>
              </div>
            </div>
            <div className={classes("row-layout overview-kpi-row")}>
              <IgrCard className={classes("kpi-card-active-shipments")}>
                <IgrCardContent>
                  <div className={classes("column-layout kpi-col-1")}>
                    <div className={classes("row-layout kpi-inner-row-1")}>
                      <p className={classes("typography__overline overview-eyebrow")}>
                        <span>ACTIVE SHIPMENTS</span>
                      </p>
                      <IgrAvatar shape="rounded" className={classes("kpi-avatar-1 kpi-avatar-1_1")}>
                        <span className={classes("material-icons icon")}>
                          <span>local_shipping</span>
                        </span>
                      </IgrAvatar>
                    </div>
                    <h4 className={classes("content")}>
                      <span>1,248</span>
                    </h4>
                    <div className={classes("row-layout kpi-trend-row-1")}>
                      <span className={classes("material-icons kpi-trend-icon-1")}>
                        <span>trending_up</span>
                      </span>
                      <p className={classes("typography__caption kpi-trend-text-1")}>
                        <span>+12%</span>
                      </p>
                      <p className={classes("typography__caption overview-eyebrow")}>
                        <span>vs last week</span>
                      </p>
                    </div>
                  </div>
                </IgrCardContent>
              </IgrCard>
              <IgrCard className={classes("kpi-card-active-shipments")}>
                <IgrCardContent>
                  <div className={classes("column-layout kpi-col-1")}>
                    <div className={classes("row-layout kpi-inner-row-1")}>
                      <p className={classes("typography__overline overview-eyebrow")}>
                        <span>ON-TIME DELIVERY</span>
                      </p>
                      <IgrAvatar shape="rounded" className={classes("kpi-avatar-1 kpi-avatar-1_2")}>
                        <span className={classes("material-icons icon")}>
                          <span>timer</span>
                        </span>
                      </IgrAvatar>
                    </div>
                    <h4 className={classes("content")}>
                      <span>94.2%</span>
                    </h4>
                    <div className={classes("row-layout kpi-trend-row-1")}>
                      <span className={classes("material-icons kpi-trend-icon-1")}>
                        <span>trending_up</span>
                      </span>
                      <p className={classes("typography__caption kpi-trend-text-1")}>
                        <span>+1.5%</span>
                      </p>
                      <p className={classes("typography__caption overview-eyebrow")}>
                        <span>this month</span>
                      </p>
                    </div>
                  </div>
                </IgrCardContent>
              </IgrCard>
              <IgrCard className={classes("kpi-card-active-shipments")}>
                <IgrCardContent>
                  <div className={classes("column-layout kpi-col-1")}>
                    <div className={classes("row-layout kpi-inner-row-1")}>
                      <p className={classes("typography__overline overview-eyebrow")}>
                        <span>WAREHOUSE CAPACITY</span>
                      </p>
                      <IgrAvatar shape="rounded" className={classes("kpi-avatar-1 kpi-avatar-1_3")}>
                        <span className={classes("material-icons icon")}>
                          <span>warehouse</span>
                        </span>
                      </IgrAvatar>
                    </div>
                    <h4 className={classes("content")}>
                      <span>78%</span>
                    </h4>
                    <div className={classes("row-layout kpi-trend-row-1")}>
                      <span className={classes("material-icons kpi-trend-icon-1")}>
                        <span>trending_up</span>
                      </span>
                      <p className={classes("typography__caption kpi-trend-text-1")}>
                        <span>+3.2%</span>
                      </p>
                      <p className={classes("typography__caption overview-eyebrow")}>
                        <span>vs last week</span>
                      </p>
                    </div>
                  </div>
                </IgrCardContent>
              </IgrCard>
              <IgrCard className={classes("kpi-card-active-shipments")}>
                <IgrCardContent>
                  <div className={classes("column-layout kpi-col-1")}>
                    <div className={classes("row-layout kpi-inner-row-1")}>
                      <p className={classes("typography__overline overview-eyebrow")}>
                        <span>DELAYED SHIPMENTS</span>
                      </p>
                      <IgrAvatar shape="rounded" className={classes("kpi-avatar-1 kpi-avatar-1_4")}>
                        <span className={classes("material-icons icon")}>
                          <span>warning</span>
                        </span>
                      </IgrAvatar>
                    </div>
                    <h4 className={classes("content")}>
                      <span>2.4%</span>
                    </h4>
                    <div className={classes("row-layout kpi-trend-row-1")}>
                      <span className={classes("material-icons kpi-trend-icon-1")}>
                        <span>trending_down</span>
                      </span>
                      <p className={classes("typography__caption kpi-trend-text-1")}>
                        <span>-0.8%</span>
                      </p>
                      <p className={classes("typography__caption overview-eyebrow")}>
                        <span>vs last month</span>
                      </p>
                    </div>
                  </div>
                </IgrCardContent>
              </IgrCard>
            </div>
            <div className={classes("row-layout overview-chart-row")}>
              <div className={classes("column-layout overview-chart-col")}>
                <div className={classes("column-layout chart-header-text")}>
                  <h5 className={classes("content")}>
                    <span>Monthly Transit Volume &amp; Fulfillment Efficiency</span>
                  </h5>
                  <p className={classes("typography__body-2 content")}>
                    <span>Distribution of shipment counts versus average transit duration in days.</span>
                  </p>
                </div>
                <ReactApexChart series={series} type="bar" options={options} className={classes("shipment-volume-chart")}></ReactApexChart>
              </div>
            </div>
            <div className={classes("row-layout overview-details-row")}>
              <div className={classes("column-layout overview-table-col")}>
                <div className={classes("column-layout dispatches-table-container")}>
                  <div className={classes("row-layout dispatches-header-row")}>
                    <div className={classes("column-layout overview-header-text")}>
                      <h5 className={classes("content")}>
                        <span>Recent Dispatches</span>
                      </h5>
                      <p className={classes("typography__body-2 overview-eyebrow")}>
                        <span>Currently active dispatches tracked across regional transport hubs.</span>
                      </p>
                    </div>
                    <IgrButton type="button" className={classes("export-report-button")}>
                      <span className={classes("material-icons")}>
                        <span>add</span>
                      </span>
                      <span>Schedule Dispatch</span>
                    </IgrButton>
                  </div>
                  <div className={classes("row-layout dispatches-toolbar")}>
                    <IgrInput type="search" value={value} label="Search Dispatches" placeholder="Search by destination or driver..." outlined={true} onChange={(e) => setValue(e.detail)} className={classes("dispatch-search-input")}>
                      <span slot="prefix">
                        <span className={classes("material-icons dispatch-search-icon")}>
                          <span>search</span>
                        </span>
                      </span>
                    </IgrInput>
                    <div className={classes("row-layout dispatch-filter-controls")}>
                      <IgrSelect outlined={true} label="Status" placeholder="All Statuses" className={classes("dispatch-status-filter")}>
                        <IgrSelectItem value="1" key="5fd03469-8604-423c-9ea4-da16c2a233d1">
                          <span>In Transit</span>
                        </IgrSelectItem>
                        <IgrSelectItem value="2" key="9b766ced-078d-4767-8884-2e644d685900">
                          <span>Delayed</span>
                        </IgrSelectItem>
                        <IgrSelectItem value="3" key="b524e2d3-5281-40cd-8086-09ebdda94c57">
                          <span>Pending Pickup</span>
                        </IgrSelectItem>
                      </IgrSelect>
                      <IgrButton variant="flat" type="button" className={classes("export-report-button")}>
                        <span className={classes("material-icons")}>
                          <span>refresh</span>
                        </span>
                        <span>Reset</span>
                      </IgrButton>
                    </div>
                  </div>
                  <IgrGrid data={logisticsStatsDSActiveDispatches} primaryKey="DispatchID" allowFiltering={true} filterMode="excelStyleFilter" width="100%" height="max-content" className={classes("ig-typography ig-scrollbar dispatches-grid")}>
                    <IgrColumn field="DispatchID" header="Dispatch ID" sortable={true} selectable={false}></IgrColumn>
                    <IgrColumn field="Driver" header="Driver" sortable={true} selectable={false}></IgrColumn>
                    <IgrColumn field="Origin" header="Origin Hub" sortable={true} selectable={false}></IgrColumn>
                    <IgrColumn field="Destination" header="Destination" sortable={true} selectable={false}></IgrColumn>
                    <IgrColumn field="ETA" header="Estimated ETA" sortable={true} selectable={false}></IgrColumn>
                    <IgrColumn field="Status" header="Status" sortable={true} selectable={false}></IgrColumn>
                  </IgrGrid>
                </div>
              </div>
              <div className={classes("column-layout overview-timeline-col")}>
                <div className={classes("column-layout timeline-container")}>
                  <div className={classes("row-layout timeline-header-row")}>
                    <div className={classes("column-layout timeline-header-text")}>
                      <h5 className={classes("content")}>
                        <span>Logistics Activity Log</span>
                      </h5>
                      <p className={classes("typography__body-2 overview-eyebrow")}>
                        <span>Chronological history of active fleet dispatches.</span>
                      </p>
                    </div>
                    <IgrButton variant="outlined" type="button" className={classes("export-report-button")}>
                      <span className={classes("material-icons")}>
                        <span>add</span>
                      </span>
                      <span>Add Event</span>
                    </IgrButton>
                  </div>
                  <IgrList className={classes("timeline-activity-list")}>
                    <div style={{ display: 'contents' }} onClick={() => setTimelineActivityListSelectedItem('0')}>
                      <IgrListItem selected={timelineActivityListSelectedItem != null && timelineActivityListSelectedItem === '0'}>
                        <div slot="start">
                          <IgrAvatar shape="rounded" className={classes("kpi-avatar-1 kpi-avatar-1_5")}>
                            <span className={classes("material-icons icon_1")}>
                              <span>local_shipping</span>
                            </span>
                          </IgrAvatar>
                        </div>
                        <div slot="title">Dispatch DIS-9042 Departed Hub</div>
                        <div slot="subtitle">10 minutes ago</div>
                        <div>
                          <p className={classes("typography__body-2 overview-eyebrow")}>
                            <span>Driver departed Chicago Hub en route to Detroit Terminal.</span>
                          </p>
                        </div>
                        <span slot="end" className={classes("material-icons activity-icon-1")}>
                          <span>chevron_right</span>
                        </span>
                      </IgrListItem>
                    </div>
                    <div style={{ display: 'contents' }} onClick={() => setTimelineActivityListSelectedItem('1')}>
                      <IgrListItem selected={timelineActivityListSelectedItem != null && timelineActivityListSelectedItem === '1'}>
                        <div slot="start">
                          <IgrAvatar shape="rounded" className={classes("kpi-avatar-1 kpi-avatar-1_6")}>
                            <span className={classes("material-icons icon_2")}>
                              <span>check_circle</span>
                            </span>
                          </IgrAvatar>
                        </div>
                        <div slot="title">Delivered: Cargo SHP-8812</div>
                        <div slot="subtitle">45 minutes ago</div>
                        <div>
                          <p className={classes("typography__body-2 overview-eyebrow")}>
                            <span>Signed confirmation received for warehouse delivery in Boston.</span>
                          </p>
                        </div>
                        <span slot="end" className={classes("material-icons activity-icon-1")}>
                          <span>chevron_right</span>
                        </span>
                      </IgrListItem>
                    </div>
                    <div style={{ display: 'contents' }} onClick={() => setTimelineActivityListSelectedItem('2')}>
                      <IgrListItem selected={timelineActivityListSelectedItem != null && timelineActivityListSelectedItem === '2'}>
                        <div slot="start">
                          <IgrAvatar shape="rounded" className={classes("kpi-avatar-1 kpi-avatar-1_7")}>
                            <span className={classes("material-icons icon_3")}>
                              <span>warning</span>
                            </span>
                          </IgrAvatar>
                        </div>
                        <div slot="title">Delay Alert: Route 90</div>
                        <div slot="subtitle">2 hours ago</div>
                        <div>
                          <p className={classes("typography__body-2 overview-eyebrow")}>
                            <span>Dispatch DIS-8740 delayed near Toledo due to severe weather conditions.</span>
                          </p>
                        </div>
                        <span slot="end" className={classes("material-icons activity-icon-1")}>
                          <span>chevron_right</span>
                        </span>
                      </IgrListItem>
                    </div>
                    <div style={{ display: 'contents' }} onClick={() => setTimelineActivityListSelectedItem('3')}>
                      <IgrListItem selected={timelineActivityListSelectedItem != null && timelineActivityListSelectedItem === '3'}>
                        <div slot="start">
                          <IgrAvatar shape="rounded" className={classes("kpi-avatar-1 kpi-avatar-1_8")}>
                            <span className={classes("material-icons icon_4")}>
                              <span>add_box</span>
                            </span>
                          </IgrAvatar>
                        </div>
                        <div slot="title">New Shipment Orders</div>
                        <div slot="subtitle">4 hours ago</div>
                        <div>
                          <p className={classes("typography__body-2 overview-eyebrow")}>
                            <span>Created orders SHP-9102 and SHP-9105 for warehouse allocations.</span>
                          </p>
                        </div>
                        <span slot="end" className={classes("material-icons activity-icon-1")}>
                          <span>chevron_right</span>
                        </span>
                      </IgrListItem>
                    </div>
                  </IgrList>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
