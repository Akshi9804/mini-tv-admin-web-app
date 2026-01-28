import { Routes } from '@angular/router';
import { SigninComponent } from './components/signin/signin.component';
import { MainComponent } from './components/main/main.component';
import { HomeComponent } from './components/home/home.component';
import { SeriesComponent } from './components/series/series.component';
import { UsersComponent } from './components/users/users.component';
import { AccountComponent } from './components/account/account.component';
import { ListedSeriesComponent } from './components/listed-series/listed-series.component';
import { SeriesUnderReviewComponent } from './components/series-under-review/series-under-review.component';
import { SelectSeriesStatusComponent } from './components/select-series-status/select-series-status.component';
import { IndividualSeriesComponent } from './components/individual-series/individual-series.component';
import { IndividualEpisodeComponent } from './components/individual-episode/individual-episode.component';
import { IndividualUserComponent } from './components/individual-user/individual-user.component';
import { ManageAdminsComponent } from './components/manage-admins/manage-admins.component';

export const routes: Routes = [
    {path:'',component:SigninComponent},
    {
        path:'admin',component:MainComponent,
        children:[
            {
                path:'',component:HomeComponent
            },
            {
                path:'series',component:SeriesComponent,
                children:[
                    {
                        path:'',component:SelectSeriesStatusComponent
                    },
                    {
                        path:'listed-series',component:ListedSeriesComponent
                    },
                    {
                        path:'series-under-review',component:SeriesUnderReviewComponent
                    },
                    {
                        path:':seriesId',component:IndividualSeriesComponent
                    },
                    {
                        path:':seriesId/:episodeId',component:IndividualEpisodeComponent
                    }
                ]
            },
            {
                path:'users',component:UsersComponent,
            },
            {
                path:'account',component:AccountComponent
            },
            {
                path:'users/:userId',component:IndividualUserComponent
            },
            {
                path:'manage-admins',component:ManageAdminsComponent
            }
        ]
    }
];
