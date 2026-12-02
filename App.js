/*
 * @author: YuZhangWang
 * @date: 2022-02-13 17:35:34
 * @link: https://yuzhang.wang/
 */

const Express = require('express')
const EjsEngine = require('ejs')
const Path = require('path')
const Axios = require('axios')
const Moment = require('moment')

const Application = Express()
const MockDataRoot = 'https://raw.githubusercontent.com/getgridea/mock-json/master'

Application.use(Express.static(__dirname))

Application.set('views', Path.join(__dirname, '/templates'))
Application.set('view engine', 'ejs')

async function FetchMockData(FileName)
{
    const RemoteResponse = await Axios.get(`${MockDataRoot}/${FileName}`,
    {
        timeout: 10000
    })
    return RemoteResponse.data
}

function HandleRouteError(res, ErrorObject)
{
    console.error(ErrorObject)
    res.status(502).send('无法获取主题演示数据，请稍后重试。')
}

/**
 * Home Page & Post List Page
 */
Application.get('/', async (req, res) =>
{
    try
    {
        const RemoteData = await FetchMockData('list.json')
        res.render('index',
        {
            ...RemoteData
        })
    }
    catch (ErrorObject)
    {
        HandleRouteError(res, ErrorObject)
    }
})

/**
 * Post Page
 */
Application.get('/post/:postName', async (req, res) =>
{
    try
    {
        const RemoteData = await FetchMockData('post.json')
        res.render('post',
        {
            ...RemoteData,
            moment: Moment,
        })
    }
    catch (ErrorObject)
    {
        HandleRouteError(res, ErrorObject)
    }
})

/**
 * Archives Page
 */
Application.get('/archives', async (req, res) =>
{
    try
    {
        const RemoteData = await FetchMockData('archives.json')
        res.render('archives',
        {
            ...RemoteData,
            moment: Moment,
        })
    }
    catch (ErrorObject)
    {
        HandleRouteError(res, ErrorObject)
    }
})

/**
 * tags Page
 */
Application.get('/tags', async (req, res) =>
{
    try
    {
        const RemoteData = await FetchMockData('tags.json')
        res.render('tags',
        {
            ...RemoteData
        })
    }
    catch (ErrorObject)
    {
        HandleRouteError(res, ErrorObject)
    }
})

/**
 * tag Page
 */
Application.get('/tag/:tagName', async (req, res) =>
{
    try
    {
        const RemoteData = await FetchMockData('tag.json')
        res.render('tag',
        {
            ...RemoteData
        })
    }
    catch (ErrorObject)
    {
        HandleRouteError(res, ErrorObject)
    }
})

const ListenPort = Number.parseInt(process.env.PORT || '3001', 10)
Application.listen(ListenPort, () =>
{
    console.log(`The server is running on ${ListenPort}`)
})