/* eslint-disable */
// Vue2 + Element UI non-engine SPA (static-page style).
// Converted/re-implemented from the Vue3 Vite project in /scaffolding.

(function (global) {
    // ---------------------------
    // Vue2 app bootstrap (globals)
    // ---------------------------
    var store = null;

    function hasPermit(permission) {
        if (!store) return false;
        var user = store.state.loginUser;
        if (!user) return false;
        if (user.id === 1) return true; // super admin
        if (!user.perms || !Array.isArray(user.perms)) return false;
        return user.perms.includes(permission);
    }

    function getElIconClass(iconName) {
        // Minimal mapping from the mock "Element Plus icon name" to Element UI icon classes.
        // If no mapping exists, return a generic icon class.
        switch (iconName) {
            case 'User':
            case 'UserFilled':
                return 'el-icon-user-solid';
            case 'Setting':
                return 'el-icon-setting';
            case 'Odometer':
                return 'el-icon-data-analysis';
            case 'Menu':
                return 'el-icon-menu';
            case 'Collection':
                return 'el-icon-document';
            case 'Document':
                return 'el-icon-document';
            case 'Tickets':
                return 'el-icon-tickets';
            case 'Key':
                return 'el-icon-key';
            default:
                return 'el-icon-menu';
        }
    }

    // ---------------------------
    // Store
    // ---------------------------
    store = new Vuex.Store({
        state: {
            loginUser: null,
        },
        mutations: {
            SET_LOGIN_USER: function (state, user) {
                state.loginUser = user;
            },
        },
        actions: {
            setLoginUser: function (_ref, user) {
                var commit = _ref.commit;
                commit('SET_LOGIN_USER', user);
            },
        },
        modules: {
            app: {
                state: {
                    appName: '后台管理系统',
                    themeColor: '#131214',
                    collapse: false,
                },
                mutations: {
                    SET_THEME_COLOR: function (state, color) {
                        state.themeColor = color;
                    },
                    SET_COLLAPSE: function (state, collapse) {
                        state.collapse = collapse;
                    },
                    TOGGLE_COLLAPSE: function (state) {
                        state.collapse = !state.collapse;
                    },
                },
                actions: {
                    setThemeColor: function (_ref2, color) {
                        var commit = _ref2.commit;
                        commit('SET_THEME_COLOR', color);
                    },
                    toggleCollapse: function (_ref3) {
                        var commit = _ref3.commit;
                        commit('TOGGLE_COLLAPSE');
                    },
                },
            },
            menu: {
                state: {
                    navTree: [],
                },
                mutations: {
                    SET_NAV_TREE: function (state, tree) {
                        state.navTree = tree;
                    },
                },
                actions: {
                    setNavTree: function (_ref4, tree) {
                        var commit = _ref4.commit;
                        commit('SET_NAV_TREE', tree);
                    },
                },
            },
            tab: {
                state: {
                    mainTabs: [],
                    mainActiveTab: null,
                },
                mutations: {
                    SET_MAIN_TABS: function (state, tabs) {
                        state.mainTabs = tabs;
                    },
                    SET_MAIN_ACTIVE_TAB: function (state, tab) {
                        state.mainActiveTab = tab;
                    },
                },
                actions: {
                    updateMainTabs: function (_ref5, tabs) {
                        var commit = _ref5.commit;
                        commit('SET_MAIN_TABS', tabs);
                    },
                    updateMainActiveTab: function (_ref6, tab) {
                        var commit = _ref6.commit;
                        commit('SET_MAIN_ACTIVE_TAB', tab);
                    },
                },
            },
        },
    });

    // Install Element UI (global ELEMENT from CDN)
    Vue.use(ELEMENT);

    // ---------------------------
    // Components
    // ---------------------------
    Vue.component('ext-button', {
        props: {
            label: { type: String, default: '' },
            icon: { type: String, default: '' },
            size: { type: String, default: 'default' },
            type: { type: String, default: null },
            loading: { type: Boolean, default: false },
            round: { type: Boolean, default: true },
            circle: { type: Boolean, default: false },
            disabled: { type: Boolean, default: false },
            perms: { type: String, default: null },
        },
        template:
            '<el-button' +
            '  :disabled="!hasPerms(perms)"' +
            '  :loading="loading"' +
            '  :size="size"' +
            '  :type="type"' +
            '  :circle="circle"' +
            '  :round="!circle"' +
            '  class="ext-button"' +
            '  @click="handleClick"' +
            '>' +
            '  <i v-if="icon" :class="icon"></i>' +
            '  <span v-if="!circle && label">{{ label }}</span>' +
            '  <span v-else-if="circle && !icon">&nbsp;</span>' +
            '</el-button>',
        methods: {
            handleClick: function (event) {
                this.$emit('click', event);
            },
            hasPerms: function (perms) {
                if (perms) {
                    return hasPermit(perms) && !this.disabled;
                }
                return true;
            },
        },
    });

    Vue.component('ext-table', {
        props: {
            columns: { type: Array, default: function () { return []; } },
            operations: { type: Array, default: function () { return []; } },
            data: { type: Array, default: function () { return []; } },
            align: { type: String, default: 'left' },
            maxHeight: { type: Number, default: 560 },
            showOperation: { type: Boolean, default: true },
            operationWidth: { type: Number, default: 205 },
            border: { type: Boolean, default: false },
            stripe: { type: Boolean, default: true },
            highlightCurrentRow: { type: Boolean, default: true },
            batchDelete: { type: Function, default: function () { return null; } },
            permsBatchDelete: { type: String, default: '' },
            disableIds: { type: Array, default: function () { return []; } },
            isPaging: { type: Boolean, default: true },
            pageSize: { type: Number, default: 9 },
            count: { type: Number, default: 0 },
            currPage: { type: Number, default: 1 },
        },
        template:
            '<el-container>' +
            '  <el-main>' +
            '    <el-table' +
            '      v-loading="loading"' +
            '      :align="align"' +
            '      :border="border"' +
            '      :data="data"' +
            '      :highlight-current-row="highlightCurrentRow"' +
            '      :max-height="maxHeight"' +
            '      :stripe="stripe"' +
            '      style="width: 100%"' +
            '      @current-change="handleCurrentRowChange"' +
            '      @selection-change="selectionChange"' +
            '    >' +
            '      <el-table-column' +
            '        v-if="batchDelete && showOperation"' +
            '        align="center"' +
            '        :selectable="selectable"' +
            '        type="selection"' +
            '        width="48"' +
            '      />' +
            '      <el-table-column' +
            '        v-for="(column, idx) in columns"' +
            '        :key="idx"' +
            '        :align="column.align"' +
            '        :fixed="column.fixed"' +
            '        :label="column.label"' +
            '        :min-width="column.minWidth"' +
            '        :prop="column.prop"' +
            '        :show-overflow-tooltip="column.showOverflowTooltip"' +
            '        :sortable="column.sortable === null ? true : column.sortable"' +
            '        :type="column.type"' +
            '        :width="column.width"' +
            '      >' +
            '        <template slot-scope="scope">' +
            '          <el-avatar' +
            '            v-if="column.propType === \'image\'"' +
            '            :size="column.imageSize || 35"' +
            '            :src="getColumnValue(scope.row, column.prop)"' +
            '            fit="cover"' +
            '          />' +
            '          <el-switch' +
            '            v-else-if="column.propType === \'bool\'"' +
            '            v-model="scope.row[column.prop]"' +
            '            @change="onBoolChange(scope.row, column, $event)"' +
            '          />' +
            '          <el-link' +
            '            v-else-if="column.propType === \'link\'"' +
            '            type="primary"' +
            '            :underline="false"' +
            '            @click="column.func && column.func(scope.row)"' +
            '          >' +
            '            {{ column.text || getColumnValue(scope.row, column.prop) || column.label }}' +
            '          </el-link>' +
            '          <span v-else-if="column.formatter">' +
            '            {{ column.formatter(getColumnValue(scope.row, column.prop), \'\', column.prop, scope.row) }}' +
            '          </span>' +
            '          <span v-else>{{ getColumnValue(scope.row, column.prop) }}</span>' +
            '        </template>' +
            '      </el-table-column>' +
            '      <el-table-column' +
            '        v-if="showOperation"' +
            '        label="操作"' +
            '        :width="operationWidth"' +
            '        align="center"' +
            '        fixed="right"' +
            '        header-align="center"' +
            '      >' +
            '        <template slot-scope="scope">' +
            '          <div style="display: flex; gap: 8px; justify-content: center">' +
            '            <template v-for="(op, idx) in operations" :key="idx">' +
            '              <ext-button' +
            '                v-if="!op.show || op.show(scope.row)"' +
            '                :disabled="!selectable(scope.row)"' +
            '                :icon="op.icon"' +
            '                :label="op.label"' +
            '                :perms="op.perms"' +
            '                :type="op.type"' +
            '                @click="op.func && op.func(scope.row)"' +
            '              />' +
            '            </template>' +
            '          </div>' +
            '        </template>' +
            '      </el-table-column>' +
            '    </el-table>' +
            '  </el-main>' +
            '  <el-footer>' +
            '    <ext-button' +
            '      v-if="batchDelete && showOperation"' +
            '      :disabled="selections.length === 0"' +
            '      label="批量删除"' +
            '      :perms="permsBatchDelete"' +
            '      type="danger"' +
            '      @click="handleBatchDelete()"' +
            '    />' +
            '    <el-pagination' +
            '      v-if="isPaging"' +
            '      :current-page="attrs.currPage"' +
            '      :page-size="pageSize"' +
            '      :total="count"' +
            '      :pager-count="5"' +
            '      layout="total, prev, pager, next, jumper"' +
            '      @current-change="handleCurrentChange"' +
            '    />' +
            '  </el-footer>' +
            '</el-container>',
        data: function () {
            return {
                attrs: {
                    searchKey: {},
                    currPage: this.currPage || 1,
                    offset: 0,
                    limit: this.pageSize,
                },
                loading: false,
                selections: [],
                isInitializing: true,
                initTimer: null,
            };
        },
        computed: {
            getColumnValue: function () {
                return function (row, prop) {
                    if (!row || !prop) return '';
                    var parts = prop.split('.');
                    var value = row[parts[0]];
                    if (value) {
                        for (var i = 1; i < parts.length; i++) {
                            if (!value) break;
                            value = value[parts[i]];
                        }
                    }
                    return value;
                };
            },
        },
        watch: {
            data: {
                handler: function () {
                    var _this = this;
                    if (this.isInitializing) {
                        if (this.initTimer) {
                            clearTimeout(this.initTimer);
                            this.initTimer = null;
                        }
                        this.$nextTick(function () {
                            _this.initTimer = setTimeout(function () {
                                _this.isInitializing = false;
                                _this.initTimer = null;
                            }, 300);
                        });
                    }
                    if (!this.isPaging) {
                        this.loading = false;
                    }
                },
                immediate: true,
            },
            currPage: {
                handler: function (newPage) {
                    if (newPage && newPage !== this.attrs.currPage) {
                        this.attrs.currPage = newPage;
                        this.attrs.offset = (newPage - 1) * this.pageSize;
                    }
                },
                immediate: true,
            },
        },
        mounted: function () {
            var _this2 = this;
            if (this.isPaging) {
                this.attrs.currPage = this.currPage || 1;
                this.attrs.offset = (this.attrs.currPage - 1) * this.pageSize;
                // When paging changes, trigger first query.
                this.queryForPaginatedList();
            } else {
                this.loading = false;
            }
            // Make sure layout doesn't get stuck if props come later.
            this.$nextTick(function () {
                // no-op placeholder
            });
        },
        beforeDestroy: function () {
            if (this.initTimer) {
                clearTimeout(this.initTimer);
                this.initTimer = null;
            }
        },
        methods: {
            queryForPaginatedList: function () {
                var _this3 = this;
                this.loading = true;
                this.isInitializing = true;
                if (this.initTimer) {
                    clearTimeout(this.initTimer);
                    this.initTimer = null;
                }

                var cb = function () {
                    _this3.loading = false;
                    _this3.$nextTick(function () {
                        _this3.initTimer = setTimeout(function () {
                            _this3.isInitializing = false;
                            _this3.initTimer = null;
                        }, 300);
                    });
                };

                // child -> parent
                this.$emit('query-for-paginated-list', { attrs: this.attrs, cb: cb });
            },
            onBoolChange: function (row, column) {
                var _this4 = this;
                // Event value ignored; v-model already mutated scope.row[column.prop].
                if (!this.isInitializing && column.clickFlag && column.func) {
                    column.func(row.id, row[column.prop]);
                }
                // prevent eslint unused warning
                void 0;
                // no-op keep
                this.$nextTick(function () {
                    _this4.$forceUpdate();
                });
            },
            selectionChange: function (selections) {
                this.selections = selections || [];
                this.$emit('selection-change', { selections: this.selections });
            },
            handleCurrentRowChange: function (row) {
                this.$emit('handle-current-row-change', row);
            },
            handleCurrentChange: function (currPage) {
                if (!this.isPaging) return;
                if (this.attrs.currPage !== currPage) {
                    this.attrs.currPage = currPage;
                    this.attrs.offset = (currPage - 1) * this.pageSize;
                    this.queryForPaginatedList();
                }
            },
            handleBatchDelete: function () {
                var _this5 = this;
                this.$confirm('确定删除选中的记录？', '提示', { type: 'warning' })
                    .then(function () {
                        var ids = (_this5.selections || []).map(function (item) {
                            return item.id;
                        });
                        if (_this5.batchDelete) {
                            _this5.batchDelete(ids);
                        }
                    })
                    .catch(function () {});
            },
            selectable: function (row) {
                if (this.disableIds && Array.isArray(this.disableIds) && this.disableIds.includes(row.id)) {
                    return false;
                }
                return true;
            },
        },
    });

    Vue.component('bread-crumb', {
        template:
            '<el-breadcrumb separator="/" class="breadcrumb">' +
            '  <el-breadcrumb-item v-for="(item, index) in navItems" :key="itemKey(item, index)">' +
            '    <router-link v-if="item.path" :to="item.path">{{ item.name }}</router-link>' +
            '    <span v-else>{{ item.name }}</span>' +
            '  </el-breadcrumb-item>' +
            '</el-breadcrumb>',
        computed: {
            navItems: function () {
                var meta = this.$route && this.$route.meta ? this.$route.meta : {};
                var nav = meta.nav;
                if (Array.isArray(nav) && nav.length > 0) {
                    return nav;
                }

                var name = this.$route && this.$route.name ? this.$route.name : '';
                if (name) {
                    return [{ path: '', name: name }];
                }
                return [];
            },
        },
        methods: {
            itemKey: function (item, index) {
                var p = item && item.path ? item.path : '';
                var n = item && item.name ? item.name : '';
                return p + '-' + n + '-' + index;
            },
        },
    });

    Vue.component('hamburger', {
        props: {
            isActive: { type: Boolean, default: false },
        },
        template:
            '<svg' +
            '  class="hamburger"' +
            '  fill="#fff"' +
            '  fill-opacity="0.8"' +
            '  :class="{ \'is-active\': isActive }"' +
            '  viewBox="0 0 1024 1024"' +
            '  version="1.1"' +
            '  xmlns="http://www.w3.org/2000/svg"' +
            '  width="64"' +
            '  height="64"' +
            '>' +
            '  <path d="M966.8023 568.849776 57.196677 568.849776c-31.397081 0-56.850799-25.452695-56.850799-56.850799l0 0c0-31.397081 25.452695-56.849776 56.850799-56.849776l909.605623 0c31.397081 0 56.849776 25.452695 56.849776 56.849776l0 0C1023.653099 543.397081 998.200404 568.849776 966.8023 568.849776z" />' +
            '  <path d="M966.8023 881.527125 57.196677 881.527125c-31.397081 0-56.850799-25.452695-56.850799-56.850799l0 0c0-31.397081 25.452695-56.849776 56.850799-56.849776l909.605623 0c31.397081 0 56.849776 25.452695 56.849776 56.849776l0 0C1023.653099 856.07443 998.200404 881.527125 966.8023 881.527125z" />' +
            '  <path d="M966.8023 256.17345 57.196677 256.17345c-31.397081 0-56.850799-25.452695-56.850799-56.850799l0 0c0-31.397081 25.452695-56.849776 56.850799-56.849776l909.605623 0c31.397081 0 56.849776 25.452695 56.849776 56.849776l0 0C1023.653099 230.720755 998.200404 256.17345 966.8023 256.17345z" />' +
            '</svg>',
    });

    Vue.component('menu-tree', {
        props: {
            menu: { type: Object, required: true },
        },
        methods: {
            handleRoute: function (menu) {
                var path = menu && menu.path ? menu.path : '';
                if (path) {
                    this.$router.push(path).catch(function () {});
                }
            },
        },
        template:
            '<el-sub-menu' +
            '  v-if="menu.children && menu.children.length >= 1"' +
            '  :index="\'\' + menu.id"' +
            '  class="submenu"' +
            '>' +
            '  <template slot="title">' +
            '    <i :class="menu.icon ? getIcon(menu.icon) : \'el-icon-menu\'" class="menu-icon"></i>' +
            '    <span style="margin-left: 6px">{{ menu.name }}</span>' +
            '  </template>' +
            '  <menu-tree v-for="item in menu.children" :key="item.id" :menu="item" />' +
            '</el-sub-menu>' +
            '<el-menu-item v-else :index="\'\' + menu.id" class="menuitem" @click="handleRoute(menu)">' +
            '  <i :class="menu.icon ? getIcon(menu.icon) : \'el-icon-menu\'" class="menu-icon"></i>' +
            '  <span style="margin-left: 4px">{{ menu.name }}</span>' +
            '</el-menu-item>',
        computed: {},
        created: function () {},
        methods: {
            handleRoute: function (menu) {
                var path = menu && menu.path ? menu.path : '';
                if (path) {
                    this.$router.push(path).catch(function () {});
                }
            },
            getIcon: function (iconName) {
                return getElIconClass(iconName);
            },
        },
    });

    Vue.component('nav-bar', {
        template:
            '<div class="menu-bar-container" :class="{ collapse: collapse }" :style="{ background: themeColor, width: collapse ? \'65px\' : \'200px\' }">' +
            '  <div class="logo" @click="goHome">' +
            '    <div v-if="collapse">{{ \'UI\' }}</div>' +
            '    <div v-else>{{ appName }}</div>' +
            '  </div>' +
            '  <el-scrollbar class="menu-scrollbar">' +
            '    <el-menu' +
            '      ref="navMenu"' +
            '      :background-color="themeColor"' +
            '      :collapse="collapse"' +
            '      :unique-opened="true"' +
            '      active-text-color="#ffd04b"' +
            '      text-color="#fff"' +
            '      class="nav-menu"' +
            '      @select="selectMenu"' +
            '    >' +
            '      <menu-tree v-for="item in navTree" :key="item.id" :menu="item" />' +
            '    </el-menu>' +
            '  </el-scrollbar>' +
            '</div>',
        computed: {
            appName: function () {
                return store.state.app.appName;
            },
            themeColor: function () {
                return store.state.app.themeColor;
            },
            collapse: function () {
                return store.state.app.collapse;
            },
            navTree: function () {
                return store.state.menu.navTree;
            },
            mainTabs: function () {
                return store.state.tab.mainTabs;
            },
        },
        watch: {
            '$route': function () {
                this.openTab(this.$route);
            },
        },
        mounted: function () {
            this.openTab(this.$route);
        },
        methods: {
            selectMenu: function () {},
            goHome: function () {
                this.$router.push('/dashboard').catch(function () {});
            },
            openTab: function (route) {
                if (!route || !route.meta || !route.meta.title) return;
                var _activeTab = null;
                var tabs = this.mainTabs || [];
                for (var i = 0; i < tabs.length; i++) {
                    if (tabs[i].name === route.meta.title) {
                        _activeTab = tabs[i];
                        break;
                    }
                }
                if (!_activeTab) {
                    _activeTab = {
                        name: route.meta.title,
                        path: route.path,
                        icon: route.meta.icon || '',
                        closable: route.path !== '/dashboard',
                    };
                    store.dispatch('updateMainTabs', tabs.concat(_activeTab));
                }
                store.dispatch('updateMainActiveTab', _activeTab);
                this.$emit('active-tab', _activeTab.name);
            },
        },
    });

    Vue.component('head-bar', {
        template:
            '<div class="headbar" :style="{ background: themeColor }">' +
            '  <span class="square-icon" @click="onCollapse">' +
            '    <hamburger :is-active="collapse"></hamburger>' +
            '  </span>' +
            '  <div class="headbar-right">' +
            '    <span class="user-info">' +
            '      {{ loginUser && (loginUser.realName || loginUser.username) ? (loginUser.realName || loginUser.username) : \'用户\' }}' +
            '    </span>' +
            '    <el-button type="danger" size="mini" @click="logout">退出登录</el-button>' +
            '  </div>' +
            '</div>',
        computed: {
            loginUser: function () {
                return store.state.loginUser;
            },
            themeColor: function () {
                return store.state.app.themeColor;
            },
            collapse: function () {
                return store.state.app.collapse;
            },
        },
        methods: {
            onCollapse: function () {
                store.commit('TOGGLE_COLLAPSE');
            },
            logout: function () {
                Cookies.remove('token');
                sessionStorage.clear();
                store.commit('SET_LOGIN_USER', null);
                this.$router.push('/login').catch(function () {});
            },
        },
    });

    Vue.component('main-content', {
        props: {
            activeTabName: { type: String, default: '' },
        },
        template:
            '<div id="main-container" :class="collapse ? \'position-collapse-left\' : \'position-left\'" class="main-container">' +
            '  <div :class="collapse ? \'position-collapse-left\' : \'position-left\'" class="main-tabs">' +
            '    <el-tabs type="card" v-model="currTabName" @tab-click="clickTab" @tab-remove="removeTab">' +
            '      <el-tab-pane' +
            '        v-for="item in mainTabs"' +
            '        :key="item.name"' +
            '        :label="item.name"' +
            '        :name="item.name"' +
            '        :closable="item.closable"' +
            '      />' +
            '    </el-tabs>' +
            '  </div>' +
            '  <div class="main-content">' +
            '    <router-view />' +
            '  </div>' +
            '</div>',
        data: function () {
            return {
                currTabName: this.activeTabName || '',
            };
        },
        computed: {
            collapse: function () {
                return store.state.app.collapse;
            },
            mainTabs: function () {
                return store.state.tab.mainTabs;
            },
            mainActiveTab: function () {
                return store.state.tab.mainActiveTab;
            },
        },
        watch: {
            activeTabName: function (val) {
                this.currTabName = val;
            },
        },
        methods: {
            clickTab: function (tab) {
                var name = tab && tab.name ? tab.name : '';
                var tabs = this.mainTabs || [];
                var currTab = null;
                for (var i = 0; i < tabs.length; i++) {
                    if (tabs[i].name === name) {
                        currTab = tabs[i];
                        break;
                    }
                }
                if (currTab && currTab.path) {
                    this.$router.push(currTab.path).catch(function () {});
                    store.dispatch('updateMainActiveTab', currTab);
                }
            },
            removeTab: function (tabName) {
                var _this = this;
                var tabs = this.mainTabs || [];
                var _mainTabs = tabs.filter(function (item) {
                    return item.name !== tabName;
                });
                store.dispatch('updateMainTabs', _mainTabs);

                // If removed active tab, navigate to last closable tab or default.
                if (store.state.tab.mainActiveTab && store.state.tab.mainActiveTab.name === tabName) {
                    if (_mainTabs.length > 0) {
                        var last = _mainTabs[_mainTabs.length - 1];
                        store.dispatch('updateMainActiveTab', last);
                        this.$router.push(last.path || '/dashboard').catch(function () {});
                    } else {
                        store.dispatch('updateMainActiveTab', null);
                        this.$router.push('/dashboard').catch(function () {});
                    }
                }
            },
        },
    });

    // ---------------------------
    // Views
    // ---------------------------
    var LoginView = {
        name: 'Login',
        template:
            '<div class="login-page">' +
            '  <div class="login-card">' +
            '    <div class="card-header">' +
            '      <h2 class="card-title">后台管理系统</h2>' +
            '    </div>' +
            '    <el-form' +
            '      ref="loginFormRef"' +
            '      :model="loginForm"' +
            '      :rules="fieldRules"' +
            '      size="large"' +
            '      class="login-form"' +
            '      @keyup.enter.native="handleLogin"' +
            '    >' +
            '      <el-form-item prop="username">' +
            '        <el-input v-model="loginForm.username" placeholder="账号"></el-input>' +
            '      </el-form-item>' +
            '      <el-form-item prop="password">' +
            '        <el-input v-model="loginForm.password" placeholder="密码" type="password" show-password></el-input>' +
            '      </el-form-item>' +
            '      <el-form-item>' +
            '        <el-button type="primary" class="login-btn" :loading="loading" @click="handleLogin">登录</el-button>' +
            '      </el-form-item>' +
            '    </el-form>' +
            '    <div class="demo-hint">' +
            '      <span v-for="account in demoAccounts" :key="account.username" class="demo-link" @click="fillAccount(account)">{{ account.label }}</span>' +
            '    </div>' +
            '  </div>' +
            '</div>',
        data: function () {
            return {
                loading: false,
                loginForm: {
                    username: 'admin',
                    password: '111111',
                },
                demoAccounts: [
                    { username: 'admin', password: '111111', label: '管理员' },
                    { username: 'editor', password: '111111', label: '编辑员' },
                    { username: 'viewer', password: '111111', label: '只读用户' },
                ],
            };
        },
        computed: {
            fieldRules: function () {
                var _this = this;
                return {
                    username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
                    password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
                };
            },
        },
        methods: {
            handleLogin: function () {
                var _this2 = this;
                if (this.loading) return;
                this.$refs.loginFormRef.validate(function (valid) {
                    if (!valid) return;
                    _this2.loading = true;

                    (async function () {
                        try {
                            var result = await mockApi.login(_this2.loginForm);
                            if (result.succeed !== 1) {
                                _this2.$message.error(result.description || '登录失败');
                                return;
                            }

                            var user = result.data;
                            Cookies.set('token', user.token);
                            sessionStorage.setItem('loginUser', JSON.stringify(user));

                            _this2.$store.dispatch('setLoginUser', user);

                            var permResult = await mockApi.getPermissions(user.id);
                            if (permResult && permResult.succeed === 1) {
                                user.perms = permResult.data;
                                sessionStorage.setItem('loginUser', JSON.stringify(user));
                                _this2.$store.dispatch('setLoginUser', user);
                            }

                            _this2.$router.push('/dashboard').catch(function () {});
                        } catch (err) {
                            _this2.$message.error((err && err.message) || '登录失败');
                        } finally {
                            _this2.loading = false;
                        }
                    })();
                });
            },
            fillAccount: function (account) {
                this.loginForm.username = account.username;
                this.loginForm.password = account.password;
            },
        },
    };

    var DashboardView = {
        name: 'Dashboard',
        template:
            '<div class="page-container">' +
            '  <el-row :gutter="10">' +
            '    <el-col :span="24">' +
            '      <el-card class="box-card">' +
            '        <div class="chart-title"><span class="chart-title-text">数据统计</span></div>' +
            '        <div ref="chartMain" class="echarts-container" style="width:100%;height:300px;min-height:300px;"></div>' +
            '      </el-card>' +
            '    </el-col>' +
            '  </el-row>' +
            '  <div style="height: 10px;"></div>' +
            '  <el-row :gutter="10">' +
            '    <el-col :span="12">' +
            '      <el-card class="box-card">' +
            '        <div class="chart-title"><span class="chart-title-text">订单统计</span></div>' +
            '        <div ref="chartOrder" class="echarts-container" style="width:100%;height:300px;min-height:300px;"></div>' +
            '      </el-card>' +
            '    </el-col>' +
            '    <el-col :span="12">' +
            '      <el-card class="box-card">' +
            '        <div class="chart-title"><span class="chart-title-text">注册用户统计</span></div>' +
            '        <div ref="chartUser" class="echarts-container" style="width:100%;height:300px;min-height:300px;"></div>' +
            '      </el-card>' +
            '    </el-col>' +
            '  </el-row>' +
            '  <div style="height: 10px;"></div>' +
            '  <el-row :gutter="10">' +
            '    <el-col :span="12">' +
            '      <el-card class="box-card">' +
            '        <div class="chart-sub-title">注册用户最近登录</div>' +
            '        <el-table :data="loginLogData" stripe>' +
            '          <el-table-column label="状态" min-width="60">' +
            '            <template slot-scope="scope">' +
            '              <el-tag :type="scope.row.status === 1 ? \'success\' : \'danger\'" size="small">{{ scope.row.status === 1 ? \'成功\' : \'失败\' }}</el-tag>' +
            '            </template>' +
            '          </el-table-column>' +
            '          <el-table-column label="记录时间" min-width="120" prop="createTime"></el-table-column>' +
            '          <el-table-column label="登录IP" min-width="100" prop="ip"></el-table-column>' +
            '        </el-table>' +
            '      </el-card>' +
            '    </el-col>' +
            '    <el-col :span="12">' +
            '      <el-card class="box-card">' +
            '        <div class="chart-sub-title">后台操作员日志</div>' +
            '        <el-table :data="operateLogData" stripe>' +
            '          <el-table-column label="操作员" min-width="100" prop="username"></el-table-column>' +
            '          <el-table-column label="操作时间" min-width="120" prop="createTime"></el-table-column>' +
            '          <el-table-column label="操作内容" min-width="200" prop="operation"></el-table-column>' +
            '          <el-table-column label="操作IP" min-width="100" prop="ip"></el-table-column>' +
            '        </el-table>' +
            '      </el-card>' +
            '    </el-col>' +
            '  </el-row>' +
            '</div>',
        data: function () {
            return {
                loginLogData: [],
                operateLogData: [],
                chartMain: null,
                chartOrder: null,
                chartUser: null,
                handleResize: null,
            };
        },
        mounted: function () {
            var _this = this;
            this.$nextTick(function () {
                _this.drawMainChart();
                _this.drawOrderChart();
                _this.drawUserChart();
            });
            this.loadData();
            this.handleResize = function () {
                if (_this.chartMain) _this.chartMain.resize();
                if (_this.chartOrder) _this.chartOrder.resize();
                if (_this.chartUser) _this.chartUser.resize();
            };
            window.addEventListener('resize', this.handleResize);
        },
        beforeDestroy: function () {
            if (this.handleResize) {
                window.removeEventListener('resize', this.handleResize);
            }
            if (this.chartMain) this.chartMain.dispose();
            if (this.chartOrder) this.chartOrder.dispose();
            if (this.chartUser) this.chartUser.dispose();
        },
        methods: {
            loadData: async function () {
                var stats = (await mockApi.getDashboardStats()).data;

                this.loginLogData = [
                    { status: 1, createTime: '2026-03-25T09:00:00.000Z', ip: '192.168.1.100' },
                    { status: 1, createTime: '2026-03-25T09:15:00.000Z', ip: '192.168.1.101' },
                    { status: 0, createTime: '2026-03-25T10:00:00.000Z', ip: '10.0.0.55' },
                    { status: 1, createTime: '2026-03-24T22:00:00.000Z', ip: '192.168.1.100' },
                    { status: 1, createTime: '2026-03-24T08:30:00.000Z', ip: '192.168.1.102' },
                ];
                this.operateLogData = [
                    { username: 'admin', createTime: '2026-03-25 09:05:00', operation: '查询用户列表', ip: '192.168.1.100' },
                    { username: 'editor', createTime: '2026-03-25 10:30:00', operation: '编辑文章', ip: '192.168.1.101' },
                    { username: 'admin', createTime: '2026-03-25 11:00:00', operation: '删除角色', ip: '192.168.1.100' },
                ];

                if (this.chartMain) {
                    this.chartMain.setOption({
                        xAxis: { data: this.generateDates(14), axisLabel: { rotate: 45, interval: 2 } },
                        series: [{ data: this.generateRandomData(14, 20, 150) }],
                    });
                }
                if (this.chartOrder) {
                    this.chartOrder.setOption({
                        xAxis: { type: 'category', data: stats.weeklyLabels },
                        series: [{ data: [0, 0, 1, 0, 25, 8, 0] }],
                    });
                }
                if (this.chartUser) {
                    this.chartUser.setOption({
                        xAxis: { type: 'category', data: stats.weeklyLabels },
                        series: [{ data: [0, 0, 0, 0, 0, 0, 0] }],
                    });
                }
            },
            generateDates: function (count) {
                var dates = [];
                var today = new Date();
                for (var i = count - 1; i >= 0; i--) {
                    var d = new Date(today);
                    d.setDate(d.getDate() - i);
                    var mm = String(d.getMonth() + 1).padStart(2, '0');
                    var dd = String(d.getDate()).padStart(2, '0');
                    dates.push(mm + '-' + dd);
                }
                return dates;
            },
            generateRandomData: function (count, min, max) {
                var data = [];
                for (var i = 0; i < count; i++) {
                    data.push(Math.floor(Math.random() * (max - min + 1)) + min);
                }
                return data;
            },
            drawMainChart: function () {
                if (!this.$refs.chartMain) return;
                this.chartMain = echarts.init(this.$refs.chartMain);
                this.chartMain.setOption({
                    tooltip: { trigger: 'axis' },
                    xAxis: { type: 'category', data: [], axisLabel: { rotate: 45, interval: 2 } },
                    yAxis: { type: 'value' },
                    series: [
                        {
                            name: '新增数据',
                            data: [],
                            type: 'line',
                            smooth: true,
                            areaStyle: {
                                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                    { offset: 0, color: 'rgba(64, 158, 255, 0.3)' },
                                    { offset: 1, color: 'rgba(64, 158, 255, 0.1)' },
                                ]),
                            },
                            itemStyle: { color: '#409EFF' },
                            markLine: {
                                data: [{ type: 'average', name: '平均值', itemStyle: { color: 'blue' } }],
                            },
                        },
                    ],
                });
            },
            drawOrderChart: function () {
                if (!this.$refs.chartOrder) return;
                this.chartOrder = echarts.init(this.$refs.chartOrder);
                this.chartOrder.setOption({
                    tooltip: { trigger: 'axis' },
                    xAxis: { type: 'category', data: [] },
                    yAxis: { type: 'value' },
                    series: [
                        {
                            name: '订单统计',
                            data: [],
                            type: 'line',
                            smooth: true,
                            itemStyle: { color: '#409EFF' },
                        },
                    ],
                });
            },
            drawUserChart: function () {
                if (!this.$refs.chartUser) return;
                this.chartUser = echarts.init(this.$refs.chartUser);
                this.chartUser.setOption({
                    tooltip: { trigger: 'axis' },
                    legend: { data: ['注册数量'] },
                    xAxis: { type: 'category', data: [] },
                    yAxis: { type: 'value' },
                    series: [
                        {
                            name: '注册数量',
                            type: 'bar',
                            data: [],
                            itemStyle: { color: '#67C23A' },
                            markLine: { data: [{ type: 'average', name: '平均值', itemStyle: { color: 'blue' } }] },
                        },
                    ],
                });
            },
        },
    };

    // Dashboard for overall layout
    var HomeView = {
        name: 'Home',
        template:
            '<div class="container">' +
            '  <nav-bar @active-tab="setActiveTab"></nav-bar>' +
            '  <head-bar></head-bar>' +
            '  <main-content :active-tab-name="activeTabName"></main-content>' +
            '</div>',
        data: function () {
            return {
                activeTabName: '',
            };
        },
        computed: {
            loginUser: function () {
                return store.state.loginUser;
            },
        },
        mounted: async function () {
            if (!this.loginUser) {
                var saved = sessionStorage.getItem('loginUser');
                if (saved) {
                    store.commit('SET_LOGIN_USER', JSON.parse(saved));
                }
            }

            await this.loadMenus();
        },
        methods: {
            setActiveTab: function (name) {
                this.activeTabName = name;
            },
            loadMenus: async function () {
                var result = await mockApi.getNavTree();
                if (result.succeed === 1) {
                    store.dispatch('setNavTree', result.data);
                }
            },
        },
    };

    // ---------------------------
    // Business pages (User/Role/Menu/Dict/Logs)
    // ---------------------------

    var UserManagementView = {
        name: 'UserManagement',
        template:
            '<div class="page-container">' +
            '  <el-row class="top-row">' +
            '    <el-col class="content-fit"><bread-crumb></bread-crumb></el-col>' +
            '    <el-col class="top-bar flex-grow">' +
            '      <el-form :inline="true" :model="filters" class="search-form">' +
            '        <el-form-item>' +
            '          <el-input v-model="filters.value" placeholder="请输入搜索内容">' +
            '            <template slot="prepend">' +
            '              <el-select v-model="filters.key" class="search-prepend" placeholder="请选择">' +
            '                <el-option v-for="item in searchFields" :key="item.prop" :label="item.label" :value="item.prop"></el-option>' +
            '              </el-select>' +
            '            </template>' +
            '            <template slot="append">' +
            '              <ext-button label="搜索" perms="system:user:view" type="primary" @click="handleRefresh"></ext-button>' +
            '            </template>' +
            '          </el-input>' +
            '        </el-form-item>' +
            '        <el-form-item>' +
            '          <el-button-group>' +
            '            <el-tooltip content="新增" placement="top">' +
            '              <el-button round @click="handleAdd"><i class="el-icon-plus"></i></el-button>' +
            '            </el-tooltip>' +
            '            <el-tooltip content="刷新" placement="top">' +
            '              <el-button round @click="handleRefresh"><i class="el-icon-refresh"></i></el-button>' +
            '            </el-tooltip>' +
            '          </el-button-group>' +
            '        </el-form-item>' +
            '      </el-form>' +
            '    </el-col>' +
            '  </el-row>' +
            '  <ext-table' +
            '    :batch-delete="batchDelete"' +
            '    :columns="columns"' +
            '    :count="paginated.attrs.count"' +
            '    :curr-page="paginated.attrs.currPage"' +
            '    :data="paginated.list"' +
            '    :operations="operations"' +
            '    :operation-width="240"' +
            '    :page-size="paginated.attrs.limit"' +
            '    :perms-batch-delete="\'system:user:delete\'"' +
            '    @query-for-paginated-list="queryForPaginatedList"' +
            '  />' +
            '  <el-dialog' +
            '    :close-on-click-modal="false"' +
            '    :title="isCreating ? \'新增用户\' : \'编辑用户\'"' +
            '    :visible.sync="editDialogVisible"' +
            '    width="40%"' +
            '  >' +
            '    <el-form ref="formData" :model="formData" :rules="formDataRules" label-position="right" label-width="80px">' +
            '      <el-row>' +
            '        <el-col :span="14">' +
            '          <el-form-item label="用户名" prop="username"><el-input v-model="formData.username"></el-input></el-form-item>' +
            '          <el-form-item label="密码" prop="password"><el-input v-model="formData.password" type="password"></el-input></el-form-item>' +
            '          <el-form-item label="邮箱" prop="email"><el-input v-model="formData.email"></el-input></el-form-item>' +
            '        </el-col>' +
            '        <el-col :span="10">' +
            '          <el-form-item label="姓名" prop="realName"><el-input v-model="formData.realName"></el-input></el-form-item>' +
            '        </el-col>' +
            '      </el-row>' +
            '      <el-row>' +
            '        <el-col :span="14">' +
            '          <el-form-item label="手机号" prop="phone"><el-input v-model="formData.phone"></el-input></el-form-item>' +
            '        </el-col>' +
            '        <el-col :span="10">' +
            '          <el-form-item label="状态" prop="status">' +
            '            <el-switch v-model="formData.status" active-text="正常" inactive-text="停用" :active-value="1" :inactive-value="0"></el-switch>' +
            '          </el-form-item>' +
            '        </el-col>' +
            '      </el-row>' +
            '      <el-row>' +
            '        <el-col :span="24">' +
            '          <el-form-item label="角色" prop="roleIds">' +
            '            <el-select v-model="formData.roleIds" multiple placeholder="请选择角色" style="width: 100%">' +
            '              <el-option v-for="item in allRoles" :key="item.id" :label="item.name" :value="item.id"></el-option>' +
            '            </el-select>' +
            '          </el-form-item>' +
            '        </el-col>' +
            '      </el-row>' +
            '    </el-form>' +
            '    <span slot="footer" class="dialog-footer">' +
            '      <el-button round @click="editDialogVisible = false">取消</el-button>' +
            '      <el-button :loading="editLoading" round type="primary" @click="submitForm">确定</el-button>' +
            '    </span>' +
            '  </el-dialog>' +
            '</div>',
        data: function () {
            return {
                filters: { key: 'username', value: '' },
                paginated: { attrs: { searchKey: {}, currPage: 1, offset: 0, limit: 9, count: 0 }, list: [] },
                operations: [
                    {
                        label: '编辑',
                        icon: 'el-icon-edit',
                        perms: 'system:user:edit',
                        type: 'primary',
                        func: function (row) {
                            // Vue2 doesn't capture `this` in object literal functions,
                            // so we will bind in created hook.
                        },
                    },
                    {
                        label: '删除',
                        icon: 'el-icon-delete',
                        perms: 'system:user:delete',
                        type: 'danger',
                        func: function () {},
                    },
                ],
                isCreating: false,
                editDialogVisible: false,
                editLoading: false,
                formData: { id: 0, username: '', password: '', realName: '', email: '', phone: '', status: 1, roleIds: [] },
                allRoles: [],
            };
        },
        computed: {
            searchFields: function () {
                return [
                    { prop: 'username', label: '用户名' },
                    { prop: 'email', label: '邮箱' },
                    { prop: 'phone', label: '手机号' },
                ];
            },
            formDataRules: function () {
                return {
                    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
                };
            },
            columns: function () {
                return [
                    { prop: 'id', label: 'ID', width: 60, showOverflowTooltip: true },
                    { prop: 'username', label: '用户名', showOverflowTooltip: true },
                    { prop: 'realName', label: '姓名', width: 120, showOverflowTooltip: true },
                    { prop: 'roleNames', label: '角色', width: 150, showOverflowTooltip: true },
                    { prop: 'email', label: '邮箱', width: 180, showOverflowTooltip: true },
                    { prop: 'phone', label: '手机号', width: 140, showOverflowTooltip: true },
                    {
                        prop: 'status',
                        label: '状态',
                        width: 80,
                        align: 'center',
                        formatter: function (val) {
                            return val === 1 ? '正常' : '停用';
                        },
                        showOverflowTooltip: true,
                    },
                    { prop: 'createTime', label: '创建时间', width: 170, showOverflowTooltip: true },
                ];
            },
        },
        created: function () {
            var _this = this;
            // Bind operation functions to component instance
            this.operations[0].func = function (row) {
                _this.editDialogVisible = true;
                _this.isCreating = false;
                _this.formData = Object.assign({}, _this.formData, row);
            };
            this.operations[1].func = function (row) {
                _this.$confirm('确定删除该用户？', '提示', { type: 'warning' })
                    .then(function () {
                        _this.batchDelete([row.id]);
                    })
                    .catch(function () {});
            };
        },
        mounted: function () {
            this.getAllRoles();
        },
        methods: {
            handleRefresh: function () {
                this.paginated.attrs.currPage = 1;
                this.paginated.attrs.offset = 0;
                this.queryForPaginatedList({ attrs: this.paginated.attrs, cb: function () {} });
            },
            async queryForPaginatedList(data) {
                if (data && data.attrs) {
                    this.paginated.attrs.currPage = data.attrs.currPage || this.paginated.attrs.currPage;
                    this.paginated.attrs.offset = data.attrs.offset !== undefined ? data.attrs.offset : this.paginated.attrs.offset;
                    this.paginated.attrs.limit = data.attrs.limit || this.paginated.attrs.limit;
                }
                this.paginated.attrs.searchKey = {};
                if (this.filters.key && this.filters.value) {
                    this.paginated.attrs.searchKey[this.filters.key] = this.filters.value;
                }
                var result = await mockApi.getUserList(this.paginated.attrs);
                if (result.succeed === 1 && result.code === 200) {
                    this.paginated.list = result.data.list;
                    this.paginated.attrs.count = result.data.count;
                }
                if (data && data.cb) data.cb();
            },
            async getAllRoles() {
                var result = await mockApi.getAllRoles();
                if (result.succeed === 1) {
                    this.allRoles = result.data;
                }
            },
            async batchDelete(ids) {
                for (var i = 0; i < ids.length; i++) {
                    await mockApi.deleteUser(ids[i]);
                    var idx = this.paginated.list.findIndex(function (v) { return v.id === ids[i]; });
                    if (idx !== -1) this.paginated.list.splice(idx, 1);
                }
                this.$message.success('删除成功');
            },
            handleAdd: function () {
                this.editDialogVisible = true;
                this.isCreating = true;
                this.formData = { id: 0, username: '', password: '', realName: '', email: '', phone: '', status: 1, roleIds: [] };
            },
            submitForm: function () {
                var _this2 = this;
                this.$refs.formData.validate(function (valid) {
                    if (!valid) return;
                    _this2.$confirm('确定提交？', '提示', {}).then(async function () {
                        _this2.editLoading = true;
                        var result = await mockApi.saveUser(Object.assign({}, _this2.formData));
                        _this2.editLoading = false;
                        if (result.succeed === 1) {
                            _this2.$message.success(result.description);
                            _this2.editDialogVisible = false;
                            _this2.handleRefresh();
                        }
                    });
                });
            },
        },
    };

    // Role management (assign permissions)
    var RoleManagementView = {
        name: 'RoleManagement',
        template:
            '<div class="page-container">' +
            '  <el-row class="top-row">' +
            '    <el-col class="content-fit"><bread-crumb></bread-crumb></el-col>' +
            '    <el-col class="top-bar flex-grow">' +
            '      <el-form :inline="true" :model="filters" class="search-form">' +
            '        <el-form-item>' +
            '          <el-input v-model="filters.value" placeholder="请输入内容">' +
            '            <template slot="prepend">' +
            '              <el-select v-model="filters.key" class="search-prepend" placeholder="请选择">' +
            '                <el-option v-for="item in searchFields" :key="item.prop" :label="item.label" :value="item.prop"></el-option>' +
            '              </el-select>' +
            '            </template>' +
            '            <template slot="append">' +
            '              <ext-button label="搜索" perms="system:role:view" type="primary" @click="handleRefresh"></ext-button>' +
            '            </template>' +
            '          </el-input>' +
            '        </el-form-item>' +
            '        <el-form-item>' +
            '          <el-button-group>' +
            '            <el-tooltip content="新增" placement="top">' +
            '              <el-button round @click="handleAdd"><i class="el-icon-plus"></i></el-button>' +
            '            </el-tooltip>' +
            '            <el-tooltip content="刷新" placement="top">' +
            '              <el-button round @click="handleRefresh"><i class="el-icon-refresh"></i></el-button>' +
            '            </el-tooltip>' +
            '          </el-button-group>' +
            '        </el-form-item>' +
            '      </el-form>' +
            '    </el-col>' +
            '  </el-row>' +
            '  <ext-table' +
            '    :batch-delete="batchDelete"' +
            '    :columns="columns"' +
            '    :count="paginated.attrs.count"' +
            '    :curr-page="paginated.attrs.currPage"' +
            '    :data="paginated.list"' +
            '    :disable-ids="disableIds"' +
            '    :operations="operations"' +
            '    :operation-width="operationWidth"' +
            '    :page-size="paginated.attrs.limit"' +
            '    :perms-batch-delete="\'system:role:view\'"' +
            '    :stripe="false"' +
            '    :highlight-current-row="true"' +
            '    @handle-current-row-change="handleRoleSelectChange"' +
            '    @query-for-paginated-list="queryForPaginatedList"' +
            '  />' +
            '  <el-container class="role-menu-container">' +
            '    <el-header class="role-menu-header">' +
            '      <span>角色授权</span>' +
            '      <div class="role-menu-header-right">' +
            '        <el-checkbox v-model="checkAll" :disabled="selectRole.id === null || disableIds.includes(selectRole.id)" @change="handleCheckAll"><b>全选</b></el-checkbox>' +
            '        <ext-button :disabled="selectRole.id === null || disableIds.includes(selectRole.id)" label="重置" perms="system:role:view" type="primary" @click="resetSelection"></ext-button>' +
            '        <ext-button :disabled="selectRole.id === null || disableIds.includes(selectRole.id)" label="提交" :loading="authLoading" perms="system:role:view" type="primary" @click="submitAuthForm"></ext-button>' +
            '      </div>' +
            '    </el-header>' +
            '    <el-main style="padding: 0px">' +
            '      <el-tree' +
            '        ref="menuTree"' +
            '        v-loading="menuLoading"' +
            '        :data="menuData"' +
            '        :props="defaultProps"' +
            '        node-key="id"' +
            '        show-checkbox' +
            '      >' +
            '        <span class="custom-tree-node" slot-scope="{ node, data }">' +
            '          <i :class="data && data.icon ? getIcon(data.icon) : \'\'" style="margin: 0 8px"></i>' +
            '          <span>{{ (node && node.label) ? node.label : \'\' }}</span>' +
            '        </span>' +
            '      </el-tree>' +
            '    </el-main>' +
            '  </el-container>' +
            '  <el-dialog :close-on-click-modal="false" :title="isCreating ? \'新增角色\' : \'编辑角色\'" :visible.sync="editDialogVisible" width="40%">' +
            '    <el-form ref="formData" :model="formData" :rules="formDataRules" label-width="80px">' +
            '      <el-form-item label="角色名" prop="name"><el-input v-model="formData.name"></el-input></el-form-item>' +
            '      <el-form-item label="备注" prop="remark"><el-input v-model="formData.remark" type="textarea"></el-input></el-form-item>' +
            '    </el-form>' +
            '    <span slot="footer" class="dialog-footer">' +
            '      <el-button round @click="editDialogVisible = false">取消</el-button>' +
            '      <el-button :loading="editLoading" round type="primary" @click="submitForm">提交</el-button>' +
            '    </span>' +
            '  </el-dialog>' +
            '</div>',
        data: function () {
            return {
                filters: { key: 'name', value: '' },
                paginated: { attrs: { searchKey: {}, currPage: 1, offset: 0, limit: 9, count: 0 }, list: [] },
                operations: [
                    {
                        label: '编辑',
                        icon: 'el-icon-edit',
                        perms: 'system:role:view',
                        type: 'primary',
                        func: function () {},
                    },
                    {
                        label: '删除',
                        icon: 'el-icon-delete',
                        perms: 'system:role:view',
                        type: 'danger',
                        func: function () {},
                    },
                ],
                disableIds: [1],
                isCreating: false,
                editDialogVisible: false,
                editLoading: false,
                formData: { id: 0, name: '', remark: '' },
                formDataRules: { name: [{ required: true, message: '请输入角色名', trigger: 'blur' }] },
                selectRole: { id: null },
                menuData: [],
                menuLoading: false,
                authLoading: false,
                checkAll: false,
                currentRoleMenus: [],
                defaultProps: { children: 'children', label: 'name' },
            };
        },
        computed: {
            operationWidth: function () {
                return this.operations.length * 120;
            },
            searchFields: function () {
                return [
                    { prop: 'name', label: '角色名' },
                    { prop: 'remark', label: '备注' },
                ];
            },
            columns: function () {
                return [
                    { prop: 'id', label: 'ID', width: 60, showOverflowTooltip: true },
                    { prop: 'name', label: '角色名', width: 120, showOverflowTooltip: true },
                    { prop: 'remark', label: '备注', showOverflowTooltip: true },
                    { prop: 'createTime', label: '创建时间', width: 160, showOverflowTooltip: true },
                ];
            },
        },
        created: function () {
            var _this = this;
            this.operations[0].func = function (row) {
                _this.editDialogVisible = true;
                _this.isCreating = false;
                _this.formData = Object.assign({}, _this.formData, row);
            };
            this.operations[1].func = function (row) {
                _this.$confirm('确定删除该角色？', '提示', { type: 'warning' })
                    .then(function () {
                        _this.batchDelete([row.id]);
                    })
                    .catch(function () {});
            };
        },
        mounted: function () {
            this.getMenuTree();
        },
        methods: {
            getIcon: function (iconName) {
                return getElIconClass(iconName);
            },
            handleRefresh: function () {
                this.paginated.attrs.currPage = 1;
                this.paginated.attrs.offset = 0;
                this.queryForPaginatedList({ attrs: this.paginated.attrs, cb: function () {} });
            },
            async queryForPaginatedList(data) {
                if (data && data.attrs) {
                    this.paginated.attrs.currPage = data.attrs.currPage || this.paginated.attrs.currPage;
                    this.paginated.attrs.offset = data.attrs.offset !== undefined ? data.attrs.offset : this.paginated.attrs.offset;
                    this.paginated.attrs.limit = data.attrs.limit || this.paginated.attrs.limit;
                }
                this.paginated.attrs.searchKey = {};
                if (this.filters.key && this.filters.value) {
                    this.paginated.attrs.searchKey[this.filters.key] = this.filters.value;
                }
                var result = await mockApi.getRoleList(this.paginated.attrs);
                if (result.succeed === 1 && result.code === 200) {
                    this.paginated.list = result.data.list;
                    this.paginated.attrs.count = result.data.count;
                }
                if (data && data.cb) data.cb();
            },
            async batchDelete(ids) {
                for (var i = 0; i < ids.length; i++) {
                    await mockApi.deleteRole(ids[i]);
                    var idx = this.paginated.list.findIndex(function (v) { return v.id === ids[i]; });
                    if (idx !== -1) this.paginated.list.splice(idx, 1);
                }
                this.$message.success('删除成功');
            },
            handleAdd: function () {
                this.editDialogVisible = true;
                this.isCreating = true;
                this.formData = { id: 0, name: '', remark: '' };
            },
            submitForm: function () {
                var _this2 = this;
                this.$refs.formData.validate(function (valid) {
                    if (!valid) return;
                    _this2.$confirm('确定提交？', '提示', {}).then(async function () {
                        _this2.editLoading = true;
                        var result = await mockApi.saveRole(Object.assign({}, _this2.formData));
                        _this2.editLoading = false;
                        if (result.succeed === 1) {
                            _this2.$message.success(result.description);
                            _this2.editDialogVisible = false;
                            _this2.handleRefresh();
                        }
                    });
                });
            },
            async getMenuTree() {
                this.menuLoading = true;
                var result = await mockApi.getMenuList();
                if (result.succeed === 1) {
                    this.menuData = result.data;
                }
                this.menuLoading = false;
            },
            handleRoleSelectChange: function (row) {
                if (row) {
                    this.selectRole = row;
                    var menuIds = row.menuIds || [];
                    this.$nextTick(function () {
                        if (_thisMenuTreeExists(this.$refs.menuTree)) {
                            // no-op
                        }
                    }.bind(this));
                    // In this static scaffold, role->menuIds is not stored in mock role list.
                    // Still keep checked state demo-friendly.
                    var ids = menuIds;
                    if (!Array.isArray(ids)) ids = [];
                    this.currentRoleMenus = ids;
                    if (this.$refs.menuTree) {
                        this.$refs.menuTree.setCheckedKeys(ids);
                    }
                }
            },
            resetSelection: function () {
                this.checkAll = false;
                if (this.$refs.menuTree) {
                    this.$refs.menuTree.setCheckedKeys(this.currentRoleMenus);
                }
            },
            handleCheckAll: function () {
                if (!this.$refs.menuTree) return;
                if (this.checkAll) {
                    var allIds = [];
                    this.collectAllIds(this.menuData, allIds);
                    this.$refs.menuTree.setCheckedKeys(allIds);
                } else {
                    this.$refs.menuTree.setCheckedKeys([]);
                }
            },
            collectAllIds: function (menuData, ids) {
                var self = this;
                (menuData || []).forEach(function (menu) {
                    ids.push(menu.id);
                    if (menu.children) self.collectAllIds(menu.children, ids);
                });
            },
            submitAuthForm: function () {
                var _this3 = this;
                this.authLoading = true;
                if (!this.$refs.menuTree) {
                    this.authLoading = false;
                    return;
                }
                var checkedNodes = this.$refs.menuTree.getCheckedNodes(false, true);
                var menuIds = (checkedNodes || []).map(function (n) { return n.id; });
                setTimeout(function () {
                    _this3.$message.success('已为角色 "' + (_this3.selectRole.name || '') + '" 分配 ' + menuIds.length + ' 个权限');
                    _this3.authLoading = false;
                }, 300);
            },
        },
    };

    // Role menu: helper; used in handleRoleSelectChange for readability.
    function _thisMenuTreeExists(menuTreeRef) {
        return !!menuTreeRef && typeof menuTreeRef.setCheckedKeys === 'function';
    }

    // System menu management
    var MenuManagementView = {
        name: 'MenuManagement',
        template:
            '<div class="page-container">' +
            '  <el-row class="top-row">' +
            '    <el-col class="content-fit"><bread-crumb></bread-crumb></el-col>' +
            '    <el-col class="top-bar flex-grow">' +
            '      <el-form :inline="true">' +
            '        <el-form-item>' +
            '          <el-button-group>' +
            '            <el-tooltip content="新增" placement="top">' +
            '              <el-button round @click="handleAdd"><i class="el-icon-plus"></i></el-button>' +
            '            </el-tooltip>' +
            '            <el-tooltip content="刷新" placement="top">' +
            '              <el-button round @click="findTreeData"><i class="el-icon-refresh"></i></el-button>' +
            '            </el-tooltip>' +
            '          </el-button-group>' +
            '        </el-form-item>' +
            '      </el-form>' +
            '    </el-col>' +
            '  </el-row>' +
            '  <el-table v-loading="loading" :data="menuTreeData" :row-key="rowKey" :tree-props="{ children: \'children\' }" :row-class-name="getRowClassName" stripe style="width: 100%">' +
            '    <el-table-column label="名称" prop="name">' +
            '      <template slot-scope="scope">' +
            '        <span :style="getNameStyle(scope.row)">{{ scope.row.name }}</span>' +
            '      </template>' +
            '    </el-table-column>' +
            '    <el-table-column align="center" label="图标" width="80">' +
            '      <template slot-scope="scope">' +
            '        <i v-if="scope.row.icon" :class="getIcon(scope.row.icon)"></i>' +
            '      </template>' +
            '    </el-table-column>' +
            '    <el-table-column align="center" label="类型" width="100" prop="type">' +
            '      <template slot-scope="scope">' +
            '        <el-tag v-if="scope.row.type === 0">目录</el-tag>' +
            '        <el-tag v-else-if="scope.row.type === 1" type="success">菜单</el-tag>' +
            '        <el-tag v-else-if="scope.row.type === 2" type="info">按钮</el-tag>' +
            '      </template>' +
            '    </el-table-column>' +
            '    <el-table-column align="center" label="上级菜单" width="120" prop="parentName"></el-table-column>' +
            '    <el-table-column :show-overflow-tooltip="true" label="菜单URL" width="180" prop="url"></el-table-column>' +
            '    <el-table-column :show-overflow-tooltip="true" label="授权标识" width="200" prop="perms"></el-table-column>' +
            '    <el-table-column align="center" label="排序" width="80" prop="orderNum"></el-table-column>' +
            '    <el-table-column label="操作" width="210" align="center">' +
            '      <template slot-scope="scope">' +
            '        <div style="display:flex; gap:8px; justify-content:center">' +
            '          <ext-button label="编辑" icon="el-icon-edit" perms="system:menu:view" @click="handleEdit(scope.row)"></ext-button>' +
            '          <ext-button label="删除" icon="el-icon-delete" perms="system:menu:view" type="danger" @click="handleDelete(scope.row)"></ext-button>' +
            '        </div>' +
            '      </template>' +
            '    </el-table-column>' +
            '  </el-table>' +
            '  <el-dialog :close-on-click-modal="false" :title="!formData.id ? \'新增菜单\' : \'编辑菜单\'" :visible.sync="dialogVisible" width="40%">' +
            '    <el-form ref="formData" :model="formData" :rules="dataRule" label-width="80px" @keyup.enter.native="submitForm">' +
            '      <el-form-item label="菜单类型" prop="type">' +
            '        <el-radio-group v-model="formData.type">' +
            '          <el-radio :label="0">目录</el-radio>' +
            '          <el-radio :label="1">菜单</el-radio>' +
            '          <el-radio :label="2">按钮</el-radio>' +
            '        </el-radio-group>' +
            '      </el-form-item>' +
            '      <el-form-item :label="menuTypeLabels[formData.type] + \'名称\'" prop="name">' +
            '        <el-input v-model="formData.name" :placeholder="menuTypeLabels[formData.type] + \'名称\'"></el-input>' +
            '      </el-form-item>' +
            '      <el-form-item label="上级菜单" prop="parentName">' +
            '        <el-select v-model="formData.parentId" placeholder="请选择上级菜单" style="width:100%">' +
            '          <el-option :value="0" label="顶级菜单"></el-option>' +
            '          <el-option v-for="item in parentMenuOptions" :key="item.id" :value="item.id" :label="item.name"></el-option>' +
            '        </el-select>' +
            '      </el-form-item>' +
            '      <el-form-item v-if="formData.type !== 0" label="授权标识" prop="perms">' +
            '        <el-input v-model="formData.perms" placeholder="如：system:user:add"></el-input>' +
            '      </el-form-item>' +
            '      <el-form-item v-if="formData.type === 1" label="菜单路由" prop="url">' +
            '        <el-row>' +
            '          <el-col :span="14"><el-input v-model="formData.url" placeholder="如：/system/user"></el-input></el-col>' +
            '          <el-col :span="10"><el-switch v-model="formData.isShow" active-text="显示" inactive-text="隐藏"></el-switch></el-col>' +
            '        </el-row>' +
            '      </el-form-item>' +
            '      <el-form-item v-if="formData.type !== 2" label="排序" prop="orderNum">' +
            '        <el-input-number v-model="formData.orderNum" :min="0" controls-position="right" style="width:80px"></el-input-number>' +
            '      </el-form-item>' +
            '      <el-form-item v-if="formData.type !== 2" label="菜单图标" prop="icon">' +
            '        <el-input v-model="formData.icon" placeholder="Element Plus 图标名"></el-input>' +
            '      </el-form-item>' +
            '    </el-form>' +
            '    <span slot="footer" class="dialog-footer">' +
            '      <el-button round @click="dialogVisible = false">取消</el-button>' +
            '      <el-button round type="primary" @click="submitForm">提交</el-button>' +
            '    </span>' +
            '  </el-dialog>' +
            '</div>',
        data: function () {
            return {
                loading: false,
                menuTreeData: [],
                dialogVisible: false,
                menuTypeLabels: ['目录', '菜单', '按钮'],
                formData: { id: 0, type: 1, name: '', parentId: 0, parentName: '', url: '', perms: '', orderNum: 0, icon: '', isShow: true },
                dataRule: { name: [{ required: true, message: '菜单名称不能为空', trigger: 'blur' }] },
            };
        },
        computed: {
            rowKey: function () {
                return function (row) { return row.id; };
            },
            parentMenuOptions: function () {
                var options = [];
                var self = this;
                this.flattenMenus(this.menuTreeData, options);
                return options.filter(function (m) { return m.type !== 2; });
            },
        },
        mounted: function () {
            this.findTreeData();
        },
        methods: {
            getIcon: function (iconName) {
                return getElIconClass(iconName);
            },
            async findTreeData() {
                this.loading = true;
                var result = await mockApi.getMenuList();
                if (result.succeed === 1) this.menuTreeData = result.data;
                this.loading = false;
            },
            flattenMenus: function (tree, result) {
                var self = this;
                (tree || []).forEach(function (item) {
                    result.push({ id: item.id, name: item.name, type: item.type });
                    if (item.children) self.flattenMenus(item.children, result);
                });
            },
            handleAdd: function () {
                this.dialogVisible = true;
                this.formData = { id: 0, type: 1, name: '', parentId: 0, parentName: '', url: '', perms: '', orderNum: 0, icon: '', isShow: true };
            },
            handleEdit: function (row) {
                this.dialogVisible = true;
                this.formData = Object.assign({}, row);
                delete this.formData.children;
            },
            handleDelete: async function (row) {
                var _this = this;
                this.$confirm('确定删除该菜单及其子菜单？', '提示', { type: 'warning' })
                    .then(async function () {
                        var result = await mockApi.deleteMenu(row.id);
                        if (result.succeed === 1) {
                            _this.$message.success('删除成功');
                            _this.findTreeData();
                        }
                    })
                    .catch(function () {});
            },
            submitForm: function () {
                var _this2 = this;
                this.$refs.formData.validate(function (valid) {
                    if (!valid) return;
                    _this2.$confirm('确定提交？', '提示', {}).then(async function () {
                        var result = await mockApi.saveMenu(Object.assign({}, _this2.formData));
                        if (result.succeed === 1) {
                            _this2.$message.success(result.description);
                            _this2.dialogVisible = false;
                            _this2.findTreeData();
                        }
                    });
                });
            },
            isLeafNode: function (row) {
                return !row.children || row.children.length === 0;
            },
            getRowClassName: function (data) {
                var row = data.row;
                return this.isLeafNode(row) ? 'leaf-node-row' : 'parent-node-row';
            },
            getNameStyle: function (row) {
                var baseStyle = { paddingLeft: '20px', lineHeight: '30px' };
                if (this.isLeafNode(row)) {
                    return Object.assign({}, baseStyle, { color: '#666', fontSize: '13px' });
                }
                return baseStyle;
            },
        },
    };

    // Dictionary management
    var DictManagementView = {
        name: 'DictManagement',
        template:
            '<div class="page-container">' +
            '  <el-row class="top-row">' +
            '    <el-col class="content-fit"><bread-crumb></bread-crumb></el-col>' +
            '    <el-col class="top-bar flex-grow">' +
            '      <el-form :inline="true" :model="filters" class="search-form">' +
            '        <el-form-item>' +
            '          <el-input v-model="filters.value" placeholder="请输入搜索内容">' +
            '            <template slot="prepend">' +
            '              <el-select v-model="filters.key" class="search-prepend" placeholder="请选择">' +
            '                <el-option v-for="item in searchFields" :key="item.prop" :label="item.label" :value="item.prop"></el-option>' +
            '              </el-select>' +
            '            </template>' +
            '            <template slot="append">' +
            '              <ext-button label="搜索" perms="system:dict:view" type="primary" @click="handleRefresh"></ext-button>' +
            '            </template>' +
            '          </el-input>' +
            '        </el-form-item>' +
            '        <el-form-item>' +
            '          <el-button-group>' +
            '            <el-tooltip content="新增" placement="top">' +
            '              <el-button round @click="handleAdd"><i class="el-icon-plus"></i></el-button>' +
            '            </el-tooltip>' +
            '            <el-tooltip content="刷新" placement="top">' +
            '              <el-button round @click="handleRefresh"><i class="el-icon-refresh"></i></el-button>' +
            '            </el-tooltip>' +
            '          </el-button-group>' +
            '        </el-form-item>' +
            '      </el-form>' +
            '    </el-col>' +
            '  </el-row>' +
            '  <ext-table' +
            '    :batch-delete="batchDelete"' +
            '    :columns="columns"' +
            '    :count="paginated.attrs.count"' +
            '    :curr-page="paginated.attrs.currPage"' +
            '    :data="paginated.list"' +
            '    :operations="operations"' +
            '    :operation-width="205"' +
            '    :page-size="paginated.attrs.limit"' +
            '    :perms-batch-delete="\'system:dict:view\'"' +
            '    @query-for-paginated-list="queryForPaginatedList"' +
            '  />' +
            '  <el-dialog :close-on-click-modal="false" :title="isCreating ? \'新增字典\' : \'编辑字典\'" :visible.sync="editDialogVisible" width="40%">' +
            '    <el-form ref="formData" :model="formData" :rules="formDataRules" label-position="right" label-width="80px">' +
            '      <el-form-item label="字典类型" prop="type"><el-input v-model="formData.type"></el-input></el-form-item>' +
            '      <el-form-item label="字典标签" prop="label"><el-input v-model="formData.label"></el-input></el-form-item>' +
            '      <el-form-item label="字典值" prop="value"><el-input v-model="formData.value"></el-input></el-form-item>' +
            '      <el-form-item label="排序"><el-input-number v-model="formData.sort" :min="1" :max="999"></el-input-number></el-form-item>' +
            '      <el-form-item label="状态">' +
            '        <el-switch v-model="formData.status" active-text="正常" inactive-text="停用" :active-value="1" :inactive-value="0"></el-switch>' +
            '      </el-form-item>' +
            '    </el-form>' +
            '    <span slot="footer" class="dialog-footer">' +
            '      <el-button round @click="editDialogVisible = false">取消</el-button>' +
            '      <el-button :loading="editLoading" round type="primary" @click="submitForm">确定</el-button>' +
            '    </span>' +
            '  </el-dialog>' +
            '</div>',
        data: function () {
            return {
                filters: { key: 'type', value: '' },
                paginated: { attrs: { searchKey: {}, currPage: 1, offset: 0, limit: 9, count: 0 }, list: [] },
                operations: [
                    {
                        label: '编辑',
                        icon: 'el-icon-edit',
                        perms: 'system:dict:view',
                        type: 'primary',
                        func: function () {},
                    },
                    {
                        label: '删除',
                        icon: 'el-icon-delete',
                        perms: 'system:dict:view',
                        type: 'danger',
                        func: function () {},
                    },
                ],
                isCreating: false,
                editDialogVisible: false,
                editLoading: false,
                formData: { id: 0, type: '', label: '', value: '', sort: 1, status: 1 },
            };
        },
        computed: {
            searchFields: function () {
                return [
                    { prop: 'type', label: '字典类型' },
                    { prop: 'label', label: '字典标签' },
                ];
            },
            formDataRules: function () {
                return {
                    type: [{ required: true, message: '请输入字典类型', trigger: 'blur' }],
                    label: [{ required: true, message: '请输入字典标签', trigger: 'blur' }],
                    value: [{ required: true, message: '请输入字典值', trigger: 'blur' }],
                };
            },
            columns: function () {
                return [
                    { prop: 'id', label: 'ID', width: 60, showOverflowTooltip: true },
                    { prop: 'type', label: '字典类型', width: 150, showOverflowTooltip: true },
                    { prop: 'label', label: '字典标签', width: 150, showOverflowTooltip: true },
                    { prop: 'value', label: '字典值', width: 120, showOverflowTooltip: true },
                    { prop: 'sort', label: '排序', width: 80, align: 'center', showOverflowTooltip: true },
                    {
                        prop: 'status',
                        label: '状态',
                        width: 80,
                        align: 'center',
                        formatter: function (val) { return val === 1 ? '正常' : '停用'; },
                        showOverflowTooltip: true,
                    },
                    { prop: 'createTime', label: '创建时间', minWidth: 150, showOverflowTooltip: true },
                ];
            },
        },
        created: function () {
            var _this = this;
            this.operations[0].func = function (row) {
                _this.editDialogVisible = true;
                _this.isCreating = false;
                _this.formData = Object.assign({}, _this.formData, row);
            };
            this.operations[1].func = function (row) {
                _this.$confirm('确定删除字典 "' + row.label + '"？', '提示', { type: 'warning' })
                    .then(async function () {
                        await _this.batchDelete([row.id]);
                    })
                    .catch(function () {});
            };
        },
        methods: {
            handleRefresh: function () {
                this.paginated.attrs.currPage = 1;
                this.paginated.attrs.offset = 0;
                this.queryForPaginatedList({ attrs: this.paginated.attrs, cb: function () {} });
            },
            async queryForPaginatedList(data) {
                if (data && data.attrs) {
                    this.paginated.attrs.currPage = data.attrs.currPage || this.paginated.attrs.currPage;
                    this.paginated.attrs.offset = data.attrs.offset !== undefined ? data.attrs.offset : this.paginated.attrs.offset;
                    this.paginated.attrs.limit = data.attrs.limit || this.paginated.attrs.limit;
                }
                this.paginated.attrs.searchKey = {};
                if (this.filters.key && this.filters.value) {
                    this.paginated.attrs.searchKey[this.filters.key] = this.filters.value;
                }
                var result = await mockApi.getDictList(this.paginated.attrs);
                if (result.succeed === 1 && result.code === 200) {
                    this.paginated.list = result.data.list;
                    this.paginated.attrs.count = result.data.count;
                }
                if (data && data.cb) data.cb();
            },
            async batchDelete(ids) {
                for (var i = 0; i < ids.length; i++) {
                    await mockApi.deleteDict(ids[i]);
                    var idx = this.paginated.list.findIndex(function (v) { return v.id === ids[i]; });
                    if (idx !== -1) this.paginated.list.splice(idx, 1);
                }
                this.$message.success('删除成功');
            },
            handleAdd: function () {
                this.editDialogVisible = true;
                this.isCreating = true;
                this.formData = { id: 0, type: '', label: '', value: '', sort: 1, status: 1 };
            },
            submitForm: function () {
                var _this2 = this;
                this.$refs.formData.validate(function (valid) {
                    if (!valid) return;
                    _this2.$confirm('确定提交？', '提示', {}).then(async function () {
                        _this2.editLoading = true;
                        var result = await mockApi.saveDict(Object.assign({}, _this2.formData));
                        _this2.editLoading = false;
                        if (result.succeed === 1) {
                            _this2.$message.success(result.description);
                            _this2.editDialogVisible = false;
                            _this2.handleRefresh();
                        }
                    });
                });
            },
        },
        mounted: function () {
            // initial query via ext-table
        },
    };

    var OperationLogView = {
        name: 'OperationLog',
        template:
            '<div class="page-container">' +
            '  <el-row class="top-row">' +
            '    <el-col class="content-fit"><bread-crumb></bread-crumb></el-col>' +
            '    <el-col class="top-bar flex-grow">' +
            '      <el-form :inline="true" :model="filters" class="search-form">' +
            '        <el-form-item>' +
            '          <el-input v-model="filters.value" placeholder="请输入搜索内容">' +
            '            <template slot="prepend">' +
            '              <el-select v-model="filters.key" class="search-prepend" placeholder="请选择">' +
            '                <el-option v-for="item in searchFields" :key="item.prop" :label="item.label" :value="item.prop"></el-option>' +
            '              </el-select>' +
            '            </template>' +
            '            <template slot="append">' +
            '              <ext-button label="搜索" type="primary" @click="handleRefresh"></ext-button>' +
            '            </template>' +
            '          </el-input>' +
            '        </el-form-item>' +
            '        <el-form-item>' +
            '          <el-button-group>' +
            '            <el-tooltip content="刷新" placement="top"><el-button round @click="handleRefresh"><i class="el-icon-refresh"></i></el-button></el-tooltip>' +
            '          </el-button-group>' +
            '        </el-form-item>' +
            '      </el-form>' +
            '    </el-col>' +
            '  </el-row>' +
            '  <ext-table' +
            '    :columns="columns"' +
            '    :count="paginated.attrs.count"' +
            '    :curr-page="paginated.attrs.currPage"' +
            '    :data="paginated.list"' +
            '    :show-operation="false"' +
            '    :page-size="paginated.attrs.limit"' +
            '    @query-for-paginated-list="queryForPaginatedList"' +
            '  />' +
            '</div>',
        data: function () {
            return {
                filters: { key: 'username', value: '' },
                paginated: { attrs: { searchKey: {}, currPage: 1, offset: 0, limit: 9, count: 0 }, list: [] },
            };
        },
        computed: {
            searchFields: function () {
                return [
                    { prop: 'username', label: '操作人' },
                    { prop: 'operation', label: '操作内容' },
                ];
            },
            columns: function () {
                return [
                    { prop: 'id', label: 'ID', width: 60, showOverflowTooltip: true },
                    { prop: 'username', label: '操作人', width: 120, showOverflowTooltip: true },
                    { prop: 'operation', label: '操作内容', minWidth: 180, showOverflowTooltip: true },
                    { prop: 'method', label: '请求方法', minWidth: 200, showOverflowTooltip: true },
                    { prop: 'ip', label: 'IP地址', width: 140, showOverflowTooltip: true },
                    { prop: 'status', label: '状态', width: 80, align: 'center', formatter: function (val) { return val === 1 ? '成功' : '失败'; }, showOverflowTooltip: true },
                    { prop: 'duration', label: '耗时(ms)', width: 100, align: 'center', showOverflowTooltip: true },
                    { prop: 'createTime', label: '操作时间', width: 170, showOverflowTooltip: true },
                ];
            },
        },
        methods: {
            handleRefresh: function () {
                this.paginated.attrs.currPage = 1;
                this.paginated.attrs.offset = 0;
                this.queryForPaginatedList({ attrs: this.paginated.attrs, cb: function () {} });
            },
            async queryForPaginatedList(data) {
                if (data && data.attrs) {
                    this.paginated.attrs.currPage = data.attrs.currPage || this.paginated.attrs.currPage;
                    this.paginated.attrs.offset = data.attrs.offset !== undefined ? data.attrs.offset : this.paginated.attrs.offset;
                    this.paginated.attrs.limit = data.attrs.limit || this.paginated.attrs.limit;
                }
                this.paginated.attrs.searchKey = {};
                if (this.filters.key && this.filters.value) {
                    this.paginated.attrs.searchKey[this.filters.key] = this.filters.value;
                }
                var result = await mockApi.getOperationLogs(this.paginated.attrs);
                if (result.succeed === 1 && result.code === 200) {
                    this.paginated.list = result.data.list;
                    this.paginated.attrs.count = result.data.count;
                }
                if (data && data.cb) data.cb();
            },
        },
    };

    var LoginLogView = {
        name: 'LoginLog',
        template:
            '<div class="page-container">' +
            '  <el-row class="top-row">' +
            '    <el-col class="content-fit"><bread-crumb></bread-crumb></el-col>' +
            '    <el-col class="top-bar flex-grow">' +
            '      <el-form :inline="true" :model="filters" class="search-form">' +
            '        <el-form-item>' +
            '          <el-input v-model="filters.value" placeholder="请输入搜索内容">' +
            '            <template slot="prepend">' +
            '              <el-select v-model="filters.key" class="search-prepend" placeholder="请选择">' +
            '                <el-option v-for="item in searchFields" :key="item.prop" :label="item.label" :value="item.prop"></el-option>' +
            '              </el-select>' +
            '            </template>' +
            '            <template slot="append">' +
            '              <ext-button label="搜索" type="primary" @click="handleRefresh"></ext-button>' +
            '            </template>' +
            '          </el-input>' +
            '        </el-form-item>' +
            '        <el-form-item>' +
            '          <el-button-group>' +
            '            <el-tooltip content="刷新" placement="top"><el-button round @click="handleRefresh"><i class="el-icon-refresh"></i></el-button></el-tooltip>' +
            '          </el-button-group>' +
            '        </el-form-item>' +
            '      </el-form>' +
            '    </el-col>' +
            '  </el-row>' +
            '  <ext-table' +
            '    :columns="columns"' +
            '    :count="paginated.attrs.count"' +
            '    :curr-page="paginated.attrs.currPage"' +
            '    :data="paginated.list"' +
            '    :show-operation="false"' +
            '    :page-size="paginated.attrs.limit"' +
            '    @query-for-paginated-list="queryForPaginatedList"' +
            '  />' +
            '</div>',
        data: function () {
            return {
                filters: { key: 'username', value: '' },
                paginated: { attrs: { searchKey: {}, currPage: 1, offset: 0, limit: 9, count: 0 }, list: [] },
            };
        },
        computed: {
            searchFields: function () {
                return [
                    { prop: 'username', label: '用户名' },
                    { prop: 'ip', label: 'IP地址' },
                ];
            },
            columns: function () {
                return [
                    { prop: 'id', label: 'ID', width: 60, showOverflowTooltip: true },
                    { prop: 'username', label: '用户名', width: 120, showOverflowTooltip: true },
                    { prop: 'ip', label: 'IP地址', width: 140, showOverflowTooltip: true },
                    { prop: 'location', label: '登录地点', width: 120, showOverflowTooltip: true },
                    { prop: 'browser', label: '浏览器', width: 140, showOverflowTooltip: true },
                    { prop: 'os', label: '操作系统', width: 130, showOverflowTooltip: true },
                    { prop: 'status', label: '状态', width: 80, align: 'center', formatter: function (val) { return val === 1 ? '成功' : '失败'; }, showOverflowTooltip: true },
                    { prop: 'message', label: '消息', minWidth: 150, showOverflowTooltip: true },
                    { prop: 'createTime', label: '登录时间', width: 170, showOverflowTooltip: true },
                ];
            },
        },
        methods: {
            handleRefresh: function () {
                this.paginated.attrs.currPage = 1;
                this.paginated.attrs.offset = 0;
                this.queryForPaginatedList({ attrs: this.paginated.attrs, cb: function () {} });
            },
            async queryForPaginatedList(data) {
                if (data && data.attrs) {
                    this.paginated.attrs.currPage = data.attrs.currPage || this.paginated.attrs.currPage;
                    this.paginated.attrs.offset = data.attrs.offset !== undefined ? data.attrs.offset : this.paginated.attrs.offset;
                    this.paginated.attrs.limit = data.attrs.limit || this.paginated.attrs.limit;
                }
                this.paginated.attrs.searchKey = {};
                if (this.filters.key && this.filters.value) {
                    this.paginated.attrs.searchKey[this.filters.key] = this.filters.value;
                }
                var result = await mockApi.getLoginLogs(this.paginated.attrs);
                if (result.succeed === 1 && result.code === 200) {
                    this.paginated.list = result.data.list;
                    this.paginated.attrs.count = result.data.count;
                }
                if (data && data.cb) data.cb();
            },
        },
    };

    var NotFoundView = {
        name: 'NotFound',
        template:
            '<div class="not-found">' +
            '  <div class="content">' +
            '    <h1 class="error-code">404</h1>' +
            '    <p class="error-text">抱歉，您访问的页面不存在</p>' +
            '    <el-button type="primary" @click="goHome">返回首页</el-button>' +
            '  </div>' +
            '</div>',
        methods: {
            goHome: function () {
                this.$router.push('/dashboard').catch(function () {});
            },
        },
    };

    // ---------------------------
    // Router + guards
    // ---------------------------
    var router = new VueRouter({
        mode: 'hash',
        routes: [
            { path: '/login', name: 'login', component: LoginView, meta: { title: '登录' } },

            // Parent layout wraps all secured pages.
            {
                path: '/',
                component: HomeView,
                redirect: '/dashboard',
                children: [
                    { path: 'dashboard', name: 'dashboard', component: DashboardView, meta: { title: '首页', nav: [{ path: '', name: '首页' }] } },
                    { path: 'system/user', name: 'systemUser', component: UserManagementView, meta: { title: '用户管理', nav: [{ path: '', name: '权限管理' }, { path: '', name: '用户管理' }] } },
                    { path: 'system/role', name: 'systemRole', component: RoleManagementView, meta: { title: '角色管理', nav: [{ path: '', name: '权限管理' }, { path: '', name: '角色管理' }] } },
                    { path: 'system/menu', name: 'systemMenu', component: MenuManagementView, meta: { title: '菜单管理', nav: [{ path: '', name: '权限管理' }, { path: '', name: '菜单管理' }] } },
                    { path: 'system/dict', name: 'systemDict', component: DictManagementView, meta: { title: '字典管理', nav: [{ path: '', name: '系统管理' }, { path: '', name: '字典管理' }] } },
                    { path: 'log/operation', name: 'logOperation', component: OperationLogView, meta: { title: '操作日志', nav: [{ path: '', name: '系统管理' }, { path: '', name: '操作日志' }] } },
                    { path: 'log/login', name: 'logLogin', component: LoginLogView, meta: { title: '登录日志', nav: [{ path: '', name: '系统管理' }, { path: '', name: '登录日志' }] } },
                ],
            },

            { path: '/404', name: 'notFound', component: NotFoundView, meta: { title: '404' } },
            { path: '*', redirect: '/404' },
        ],
    });

    router.beforeEach(function (to, from, next) {
        if (to && to.meta && to.meta.title) {
            document.title = to.meta.title + ' - 后台管理系统';
        }
        if (to.path === '/login') {
            return next();
        }

        var token = Cookies.get('token');
        var savedUser = sessionStorage.getItem('loginUser');
        if (!token && !savedUser) {
            return next('/login');
        }
        next();
    });

    // HomeView renders sidebar/headbar and a tab-like container using store.tab.
    // Child routes render inside <router-view> in main-content.

    // ---------------------------
    // Mount
    // ---------------------------
    new Vue({
        el: '#app',
        router: router,
        store: store,
        template: '<router-view></router-view>',
    });
})(window);

