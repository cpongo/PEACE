import { Hono } from 'hono'
import { getLayout } from '../templates/layout'
import { getHomePage } from '../templates/home'
import { getMandatPage } from '../templates/mandat'
import { getPiliersPage } from '../templates/piliers'
import { getProgrammesPage } from '../templates/programmes'
import { getActualitesPage } from '../templates/actualites'
import { getGalleriePage } from '../templates/galerie'
import { getSermonsPage } from '../templates/sermons'
import { getEducationPage } from '../templates/education'
import { getInstitutPage } from '../templates/institut'
import { getDonsPage } from '../templates/dons'
import { getAdminPage } from '../templates/admin_dashboard'

export const htmlPages = new Hono()

htmlPages.get('/', (c) => c.html(getHomePage()))
htmlPages.get('/mandat', (c) => c.html(getMandatPage()))
htmlPages.get('/piliers', (c) => c.html(getPiliersPage()))
htmlPages.get('/programmes', (c) => c.html(getProgrammesPage()))
htmlPages.get('/actualites', (c) => c.html(getActualitesPage()))
htmlPages.get('/galerie', (c) => c.html(getGalleriePage()))
htmlPages.get('/sermons', (c) => c.html(getSermonsPage()))
htmlPages.get('/education', (c) => c.html(getEducationPage()))
htmlPages.get('/institut-biblique', (c) => c.html(getInstitutPage()))
htmlPages.get('/dons', (c) => c.html(getDonsPage()))
htmlPages.get('/admin', (c) => c.html(getAdminPage()))
htmlPages.get('/admin/*', (c) => c.html(getAdminPage()))
