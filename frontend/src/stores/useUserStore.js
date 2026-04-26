import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
    state: () => ({
        userId: localStorage.getItem('userId') || '',   // 从localStorage获取
        userName: localStorage.getItem('userName') || '',  // 从localStorage获取
        email: localStorage.getItem('email') || '',
    }),
    actions: {
        setUserInfo(user) {
            this.userName = user.userName;
            this.userId = user.userId;
            this.email = user.email;
            // 保存到localStorage
            localStorage.setItem('userId', user.userId);
            localStorage.setItem('userName', user.userName);
            localStorage.setItem('email', user.email);
        },

        updateUserInfo(user) {
            this.userName = user.userName;
            this.email = user.email;
            this.userId = user.userId;
            // 更新localStorage
            localStorage.setItem('userId', user.userId);
            localStorage.setItem('userName', user.userName);
            localStorage.setItem('email', user.email);
        },

        clearUserInfo() {
            this.userId = '';
            this.userName = '';
            this.email = '';
            // 清除localStorage中的用户信息
            localStorage.removeItem('userId');
            localStorage.removeItem('userName');
            localStorage.removeItem('email');
        }
    }
});
