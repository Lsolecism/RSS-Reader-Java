import { defineStore } from 'pinia'
import { useUserStore } from '@/stores/useUserStore.js'
import { ElNotification } from 'element-plus'
import { getFirstImage } from '@/utils/getFirstImage.js'

export const useCategoryStore = defineStore('category', {
  state: () => ({
    // 用户专属动态数据
    nextCategoryId: 1,
    HasLoaded: false,
    UserCategories: [],
    // 新增：记录被删除的RSS源和文章ID
    DeletedRssIds: [],
    DeletedRssItemIds: [],
    // 记录已读和已点赞的RSS项目
    LikedRssItemIds: [],
    ReadRssItemIds: [],
  }),
  actions: {
    SaveRss(){
      fetch('http://localhost:5000/rss/updateRSS', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          userId: useUserStore().userId,
          deleteRSSItemIds:  this.DeletedRssItemIds,
          deleteRSSIds: this.DeletedRssIds,
          likeRSSItemIds: this.LikedRssItemIds,
          readRSSItemIds: this.ReadRssItemIds,
        }),
      }).then((response) => response.json())
      .then((data) => {
        if (data.code === 200){
          console .log("chengg");
        }
        else{
          ElNotification.error({
            title: '错误',
            message: '保存失败',
          })
        }
      })
    },


    // 创建分组
    createCategory(name, rss_url, rssId) {
      const category = {
        Id: this.nextCategoryId++,
        RssId: rssId,
        userName: String(name),
        RssUrl: rss_url,
        Items: [],
      }
      this.UserCategories.push(category)
      return category.Id
    },

    initData() {
      this.clearUserCategories()
      fetch('http://localhost:5000/rss/initRSS', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          userId: useUserStore().userId,
          rssTitle: null,
          rssFeed: null,
        }),
      })
        .then((response) => response.json())
        .then((data) => {
          console.log(data);

          // 清空现有分类
          this.clearUserCategories();

          // 遍历 data 数组，创建分类并添加 RSS 项目
          data.data.forEach(rssItem => {
            const { rssSubscription, rssItems } = rssItem;

            // 创建分类
            const categoryId = this.createCategory(
              rssSubscription.rssTitle,
              rssSubscription.rssFeed,
              rssSubscription.rssId
            );

            // 将 RSS 项目添加到分类中
            rssItems.forEach(rssItem => {
              console.log(rssItem)
              rssItem.readed = rssItem.readed === 1;  // 1 -> true，其他值 -> false
              rssItem.liked = rssItem.liked === 1;    // 1 -> true，其他值 -> false
              rssItem.imageUrl = getFirstImage(rssItem.contents)
              console.log(rssItem.imageUrl)
              this.addItem(categoryId, rssItem);
            });
          });

          // 设置加载状态为 true
          this.setLoadedStatus(true);
        })
        .catch((error) => {
          console.error('RSS源初始化失败:', error);
          ElNotification.error({
            title: '错误',
            message: 'RSS源初始化失败',
          })
        });
    },

    // 删除分组
    removeCategory(categoryId) {
      const index = this.UserCategories.findIndex(
        (category) => category.Id === categoryId
      )
      if (index !== -1) {
        const category = this.UserCategories[index]
        // 记录被删除的RSS URL
        if (category.RssUrl) {
          this.DeletedRssIds.push(category.RssId)
        }
        // 记录该分类下所有文章的rssItemId
        category.Items.forEach(item => {
          if (item.rssItemId) {
            this.DeletedRssItemIds.push(item.rssItemId)
          }
        })
        this.UserCategories.splice(index, 1)
        console.log('删除条目：', this.DeletedRssItemIds)
        console.log('删除分类：', this.DeletedRssIds)
      }
       this.SaveRss()
    },

    //添加内容
    addItem(categoryId, item) {
      const category = this.UserCategories.find(
        (category) => category.Id === categoryId
      )
      if (category) {
        category.Items.push(item)
      }
      console.log(category)
    },

    // 删除条目
    removeItem(categoryId, item) {
      const category = this.UserCategories.find(
        (category) => category.Id === categoryId
      )
      if (!category) return

      // 记录被删除的文章ID
      if (item.rssItemId) {
        this.DeletedRssItemIds.push(item.rssItemId)
      }

      category.Items = category.Items.filter(
        (currentItem) => currentItem.rssItemId !== item.rssItemId
      )

      if (category.Items.length === 0) {
        this.removeCategory(categoryId)
      }
      console.log('删除条目：', this.DeletedRssItemIds)
      console.log('删除分类：', this.DeletedRssIds)
      this.SaveRss()
    },

    setLoadedStatus(status) {
      this.HasLoaded = status
    },

    clearUserCategories() {
      this.UserCategories = []
      this.nextCategoryId = 1
      this.HasLoaded = false
      this.DeletedRssIds = []
      this.DeletedRssItemIds = []
      this.LikedRssItemIds = []
      this.ReadRssItemIds = []
    },

    setArticleIsReaded(rssItemId, IsReaded) {
      this.UserCategories.forEach((category) => {
        category.Items.forEach((item, index) => {
          if (item.rssItemId === rssItemId) {
            this.$patch(() => {
              item.readed = IsReaded
              this.ReadRssItemIds.push(item.rssItemId)
              })
          }
        })
      })
      this.SaveRss()
    },
    // 设置文章的收藏状态
    setArticleLiked(rssItemId, isLiked) {
      this.UserCategories.forEach((category) => {
        const article = category.Items.find((item) => item.rssItemId === rssItemId)
        if (article) {
          article.liked = isLiked
          // 更新点赞数组
          this.LikedRssItemIds.push(article.rssItemId)
        }
      })
      this.SaveRss()
    },
  },
  getters: {
    fullCategories(state) {
      return state.UserCategories
    },
  },
})
